import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit, Trash2, Eye, Upload, X, Save, LogOut, FileSpreadsheet } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useProducts } from '../hooks/useProducts';
import ExcelUploader from '../components/ExcelUploader';
import { Product } from '../types';

const AdminPanel = () => {
  const { user, signOut, isAdmin, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { 
    products, 
    loading: productsLoading, 
    error: productsError, 
    addProduct, 
    updateProduct, 
    deleteProduct 
  } = useProducts();
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [draggedImages, setDraggedImages] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showExcelUploader, setShowExcelUploader] = useState(false);

  useEffect(() => {
    if (!authLoading && (!user || !isAdmin)) {
      navigate('/admin');
    }
  }, [user, isAdmin, authLoading, navigate]);

  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '',
    description: '',
    price: 0,
    originalPrice: 0,
    category: 'anillos',
    images: [],
    isNew: false,
    rating: 5,
    reviews: 0
  });

  const handleLogout = () => {
    signOut();
    // Navigation will be handled by the auth state change
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newImages: string[] = [];
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onload = (event) => {
          if (event.target?.result) {
            newImages.push(event.target.result as string);
            if (newImages.length === files.length) {
              setDraggedImages(prev => [...prev, ...newImages]);
            }
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files) {
      const newImages: string[] = [];
      Array.from(files).forEach(file => {
        if (file.type.startsWith('image/')) {
          const reader = new FileReader();
          reader.onload = (event) => {
            if (event.target?.result) {
              newImages.push(event.target.result as string);
              if (newImages.length === files.length) {
                setDraggedImages(prev => [...prev, ...newImages]);
              }
            }
          };
          reader.readAsDataURL(file);
        }
      });
    }
  };

  const handleAddProduct = async () => {
    if (newProduct.name && newProduct.price && draggedImages.length > 0) {
      setIsSubmitting(true);
      try {
        const product: Omit<Product, 'id' | 'dateAdded'> = {
          name: newProduct.name,
          description: newProduct.description || '',
          price: newProduct.price,
          originalPrice: newProduct.originalPrice || undefined,
          category: newProduct.category as 'anillos' | 'collares' | 'pulseras' | 'aretes',
          images: draggedImages,
          isNew: newProduct.isNew || false,
          rating: newProduct.rating || 5,
          reviews: newProduct.reviews || 0
        };
        
        await addProduct(product);
        
        // Reset form
        setNewProduct({
          name: '',
          description: '',
          price: 0,
          originalPrice: 0,
          category: 'anillos',
          images: [],
          isNew: false,
          rating: 5,
          reviews: 0
        });
        setDraggedImages([]);
        setShowAddForm(false);
      } catch (error) {
        alert('Error al agregar producto: ' + (error instanceof Error ? error.message : 'Error desconocido'));
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleUpdateProduct = async () => {
    if (editingProduct) {
      setIsSubmitting(true);
      try {
        const updatedImages = draggedImages.length > 0 ? draggedImages : editingProduct.images;
        const updatedProduct = {
          ...editingProduct,
          images: updatedImages
        };
        
        await updateProduct(editingProduct.id, updatedProduct);
        setEditingProduct(null);
        setDraggedImages([]);
      } catch (error) {
        alert('Error al actualizar producto: ' + (error instanceof Error ? error.message : 'Error desconocido'));
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleBulkImport = async (products: Omit<Product, 'id' | 'dateAdded'>[]) => {
    const errors: string[] = [];
    let successCount = 0;

    for (const product of products) {
      try {
        await addProduct(product);
        successCount++;
      } catch (error) {
        errors.push(`Error al importar "${product.name}": ${error instanceof Error ? error.message : 'Error desconocido'}`);
      }
    }

    if (errors.length > 0) {
      alert(`Se importaron ${successCount} productos exitosamente.\n\nErrores:\n${errors.join('\n')}`);
    } else {
      alert(`¡Éxito! Se importaron ${successCount} productos correctamente.`);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (confirm('¿Estás seguro de que quieres eliminar este producto?')) {
      try {
        await deleteProduct(id);
      } catch (error) {
        alert('Error al eliminar producto: ' + (error instanceof Error ? error.message : 'Error desconocido'));
      }
    }
  };

  const startEdit = (product: Product) => {
    setEditingProduct(product);
    setDraggedImages([]);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-luxury-600"></div>
      </div>
    );
  }

  if (!user || !isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="font-playfair text-2xl font-bold text-gray-900">
              Panel de Administración
            </h1>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Bienvenido, {user.email}</span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Cerrar Sesión
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Loading and Error States */}
        {productsLoading && (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-luxury-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Cargando productos...</p>
          </div>
        )}

        {productsError && (
          <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-md mb-6">
            Error: {productsError}
          </div>
        )}

        {/* Add Product Button */}
        <div className="mb-8">
          <div className="flex gap-4">
            <button
              onClick={() => setShowAddForm(true)}
              className="bg-yellow-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-yellow-700 transition-colors flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Agregar Producto
            </button>
            <button
              onClick={() => setShowExcelUploader(true)}
              className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center gap-2"
            >
              <FileSpreadsheet className="w-5 h-5" />
              Importar desde Excel
            </button>
          </div>
        </div>

        {/* Add/Edit Product Form */}
        {(showAddForm || editingProduct) && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="font-playfair text-2xl font-bold">
                    {editingProduct ? 'Editar Producto' : 'Agregar Producto'}
                  </h2>
                  <button
                    onClick={() => {
                      setShowAddForm(false);
                      setEditingProduct(null);
                      setDraggedImages([]);
                    }}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nombre del Producto
                    </label>
                    <input
                      type="text"
                      value={editingProduct ? editingProduct.name : newProduct.name}
                      onChange={(e) => {
                        if (editingProduct) {
                          setEditingProduct({...editingProduct, name: e.target.value});
                        } else {
                          setNewProduct({...newProduct, name: e.target.value});
                        }
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                      placeholder="Ej: Anillo de Plata Elegante"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Descripción
                    </label>
                    <textarea
                      value={editingProduct ? editingProduct.description : newProduct.description}
                      onChange={(e) => {
                        if (editingProduct) {
                          setEditingProduct({...editingProduct, description: e.target.value});
                        } else {
                          setNewProduct({...newProduct, description: e.target.value});
                        }
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                      rows={3}
                      placeholder="Descripción detallada del producto"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Precio
                      </label>
                      <input
                        type="number"
                        value={editingProduct ? editingProduct.price : newProduct.price}
                        onChange={(e) => {
                          if (editingProduct) {
                            setEditingProduct({...editingProduct, price: Number(e.target.value)});
                          } else {
                            setNewProduct({...newProduct, price: Number(e.target.value)});
                          }
                        }}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                        placeholder="0"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Precio Original (opcional)
                      </label>
                      <input
                        type="number"
                        value={editingProduct ? editingProduct.originalPrice || '' : newProduct.originalPrice}
                        onChange={(e) => {
                          if (editingProduct) {
                            setEditingProduct({...editingProduct, originalPrice: Number(e.target.value) || undefined});
                          } else {
                            setNewProduct({...newProduct, originalPrice: Number(e.target.value)});
                          }
                        }}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                        placeholder="0"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Categoría
                    </label>
                    <select
                      value={editingProduct ? editingProduct.category : newProduct.category}
                      onChange={(e) => {
                        if (editingProduct) {
                          setEditingProduct({...editingProduct, category: e.target.value as any});
                        } else {
                          setNewProduct({...newProduct, category: e.target.value as any});
                        }
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    >
                      <option value="anillos">Anillos</option>
                      <option value="collares">Collares</option>
                      <option value="pulseras">Pulseras</option>
                      <option value="aretes">Aretes</option>
                    </select>
                  </div>

                  {/* Image Upload */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Imágenes del Producto
                    </label>
                    <div
                      onDrop={handleDrop}
                      onDragOver={(e) => e.preventDefault()}
                      className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-yellow-500 transition-colors"
                    >
                      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600 mb-2">
                        Arrastra las imágenes aquí o 
                        <label className="text-yellow-600 hover:text-yellow-700 cursor-pointer ml-1">
                          haz clic para seleccionar
                          <input
                            type="file"
                            multiple
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden"
                          />
                        </label>
                      </p>
                      <p className="text-sm text-gray-500">PNG, JPG, GIF hasta 10MB</p>
                    </div>

                    {/* Image Preview */}
                    {draggedImages.length > 0 && (
                      <div className="mt-4 grid grid-cols-3 gap-4">
                        {draggedImages.map((image, index) => (
                          <div key={index} className="relative">
                            <img
                              src={image}
                              alt={`Preview ${index}`}
                              className="w-full h-24 object-cover rounded-md"
                            />
                            <button
                              onClick={() => setDraggedImages(draggedImages.filter((_, i) => i !== index))}
                              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Existing Images (for edit mode) */}
                    {editingProduct && draggedImages.length === 0 && (
                      <div className="mt-4 grid grid-cols-3 gap-4">
                        {editingProduct.images.map((image, index) => (
                          <img
                            key={index}
                            src={image}
                            alt={`Current ${index}`}
                            className="w-full h-24 object-cover rounded-md"
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="isNew"
                      checked={editingProduct ? editingProduct.isNew : newProduct.isNew}
                      onChange={(e) => {
                        if (editingProduct) {
                          setEditingProduct({...editingProduct, isNew: e.target.checked});
                        } else {
                          setNewProduct({...newProduct, isNew: e.target.checked});
                        }
                      }}
                      className="mr-2"
                    />
                    <label htmlFor="isNew" className="text-sm text-gray-700">
                      Marcar como nuevo
                    </label>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button
                      onClick={editingProduct ? handleUpdateProduct : handleAddProduct}
                      disabled={isSubmitting}
                      className="bg-yellow-600 text-white px-6 py-2 rounded-md font-semibold hover:bg-yellow-700 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Save className="w-4 h-4" />
                      {isSubmitting ? 'Guardando...' : (editingProduct ? 'Actualizar' : 'Agregar')} Producto
                    </button>
                    <button
                      onClick={() => {
                        setShowAddForm(false);
                        setEditingProduct(null);
                        setDraggedImages([]);
                      }}
                      className="border border-gray-300 text-gray-700 px-6 py-2 rounded-md font-semibold hover:bg-gray-50 transition-colors"
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Excel Uploader */}
        {showExcelUploader && (
          <ExcelUploader
            onProductsImported={handleBulkImport}
            onClose={() => setShowExcelUploader(false)}
          />
        )}

        {/* Products Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              Productos ({products.length})
            </h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Producto
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Categoría
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Precio
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Estado
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-12 h-12 rounded-md object-cover mr-4"
                        />
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {product.name}
                          </div>
                          <div className="text-sm text-gray-500 max-w-xs truncate">
                            {product.description}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800 capitalize">
                        {product.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      ${product.price.toLocaleString('es-MX')} MXN
                      {product.originalPrice && (
                        <div className="text-xs text-gray-500 line-through">
                          ${product.originalPrice.toLocaleString('es-MX')} MXN
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {product.isNew && (
                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                          Nuevo
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => window.open(`/product/${product.id}`, '_blank')}
                          className="text-blue-600 hover:text-blue-900 p-1"
                          title="Ver producto"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => startEdit(product)}
                          className="text-yellow-600 hover:text-yellow-900 p-1"
                          title="Editar producto"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(product.id)}
                          className="text-red-600 hover:text-red-900 p-1"
                          title="Eliminar producto"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;