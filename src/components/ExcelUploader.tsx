import React, { useState } from 'react';
import { Upload, FileSpreadsheet, AlertCircle, CheckCircle, X } from 'lucide-react';
import * as XLSX from 'xlsx';
import { Product } from '../types';

interface ExcelUploaderProps {
  onProductsImported: (products: Omit<Product, 'id' | 'dateAdded'>[]) => Promise<void>;
  onClose: () => void;
}

interface ExcelProduct {
  nombre: string;
  descripcion?: string;
  precio: number;
  precio_original?: number;
  categoria: 'anillos' | 'collares' | 'pulseras' | 'aretes';
  imagenes?: string;
  es_nuevo?: boolean | string;
  calificacion?: number;
  reseñas?: number;
}

const ExcelUploader: React.FC<ExcelUploaderProps> = ({ onProductsImported, onClose }) => {
  const [dragActive, setDragActive] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [previewData, setPreviewData] = useState<Omit<Product, 'id' | 'dateAdded'>[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [showPreview, setShowPreview] = useState(false);

  const validateProduct = (product: ExcelProduct, rowIndex: number): string[] => {
    const errors: string[] = [];
    
    if (!product.nombre || product.nombre.trim() === '') {
      errors.push(`Fila ${rowIndex + 2}: El nombre es obligatorio`);
    }
    
    if (!product.precio || isNaN(Number(product.precio)) || Number(product.precio) <= 0) {
      errors.push(`Fila ${rowIndex + 2}: El precio debe ser un número mayor a 0`);
    }
    
    if (!product.categoria || !['anillos', 'collares', 'pulseras', 'aretes'].includes(product.categoria)) {
      errors.push(`Fila ${rowIndex + 2}: La categoría debe ser: anillos, collares, pulseras o aretes`);
    }
    
    if (product.precio_original && (isNaN(Number(product.precio_original)) || Number(product.precio_original) <= Number(product.precio))) {
      errors.push(`Fila ${rowIndex + 2}: El precio original debe ser mayor al precio actual`);
    }
    
    if (product.calificacion && (isNaN(Number(product.calificacion)) || Number(product.calificacion) < 0 || Number(product.calificacion) > 5)) {
      errors.push(`Fila ${rowIndex + 2}: La calificación debe estar entre 0 y 5`);
    }
    
    if (product.reseñas && (isNaN(Number(product.reseñas)) || Number(product.reseñas) < 0)) {
      errors.push(`Fila ${rowIndex + 2}: Las reseñas deben ser un número mayor o igual a 0`);
    }
    
    return errors;
  };

  const processExcelFile = (file: File) => {
    setIsProcessing(true);
    setErrors([]);
    
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet) as ExcelProduct[];
        
        if (jsonData.length === 0) {
          setErrors(['El archivo Excel está vacío o no tiene datos válidos']);
          setIsProcessing(false);
          return;
        }
        
        const validationErrors: string[] = [];
        const validProducts: Omit<Product, 'id' | 'dateAdded'>[] = [];
        
        jsonData.forEach((row, index) => {
          const rowErrors = validateProduct(row, index);
          validationErrors.push(...rowErrors);
          
          if (rowErrors.length === 0) {
            // Procesar imágenes (separadas por comas o punto y coma)
            let images: string[] = [];
            if (row.imagenes && typeof row.imagenes === 'string') {
              images = row.imagenes
                .split(/[,;]/)
                .map(url => url.trim())
                .filter(url => url.length > 0);
            }
            
            // Si no hay imágenes, usar una imagen por defecto según la categoría
            if (images.length === 0) {
              const defaultImages = {
                anillos: 'https://images.pexels.com/photos/1446624/pexels-photo-1446624.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop',
                collares: 'https://images.pexels.com/photos/1213691/pexels-photo-1213691.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop',
                pulseras: 'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop',
                aretes: 'https://images.pexels.com/photos/1446624/pexels-photo-1446624.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop'
              };
              images = [defaultImages[row.categoria]];
            }
            
            const product: Omit<Product, 'id' | 'dateAdded'> = {
              name: row.nombre.trim(),
              description: row.descripcion?.trim() || '',
              price: Number(row.precio),
              originalPrice: row.precio_original ? Number(row.precio_original) : undefined,
              category: row.categoria,
              images: images,
              isNew: typeof row.es_nuevo === 'string' 
                ? row.es_nuevo.toLowerCase() === 'true' || row.es_nuevo.toLowerCase() === 'sí' || row.es_nuevo === '1'
                : Boolean(row.es_nuevo),
              rating: row.calificacion ? Number(row.calificacion) : 5,
              reviews: row.reseñas ? Number(row.reseñas) : 0
            };
            
            validProducts.push(product);
          }
        });
        
        if (validationErrors.length > 0) {
          setErrors(validationErrors);
        }
        
        if (validProducts.length > 0) {
          setPreviewData(validProducts);
          setShowPreview(true);
        }
        
      } catch (error) {
        setErrors(['Error al procesar el archivo Excel. Verifica que el formato sea correcto.']);
      } finally {
        setIsProcessing(false);
      }
    };
    
    reader.readAsArrayBuffer(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = e.dataTransfer.files;
    if (files && files[0]) {
      const file = files[0];
      if (file.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' || 
          file.type === 'application/vnd.ms-excel' ||
          file.name.endsWith('.xlsx') || 
          file.name.endsWith('.xls')) {
        processExcelFile(file);
      } else {
        setErrors(['Por favor selecciona un archivo Excel (.xlsx o .xls)']);
      }
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      processExcelFile(files[0]);
    }
  };

  const handleImport = async () => {
    try {
      setIsProcessing(true);
      await onProductsImported(previewData);
      onClose();
    } catch (error) {
      setErrors(['Error al importar productos: ' + (error instanceof Error ? error.message : 'Error desconocido')]);
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadTemplate = () => {
    // Crear workbook
    const wb = XLSX.utils.book_new();
    
    // Datos de ejemplo
    const templateData = [
      ['nombre', 'descripcion', 'precio', 'precio_original', 'categoria', 'imagenes', 'es_nuevo', 'calificacion', 'reseñas'],
      ['Anillo de Plata Elegante', 'Hermoso anillo de plata 925 con diseño minimalista', 2500, 3000, 'anillos', 'https://images.pexels.com/photos/1446624/pexels-photo-1446624.jpeg', 'sí', 4.8, 25],
      ['Collar Cadena Clásica', 'Collar de plata 925 con cadena eslabón clásico', 4690, '', 'collares', 'https://images.pexels.com/photos/1213691/pexels-photo-1213691.jpeg', 'no', 4.9, 28],
      ['Pulsera Charm Delicada', 'Pulsera de plata con pequeños charms colgantes', 2190, 2890, 'pulseras', '', 'sí', 4.7, 19],
      ['Aretes Gota Modernos', 'Aretes de plata con diseño de gota contemporáneo', 2490, '', 'aretes', '', 'no', 4.6, 15]
    ];
    
    // Crear worksheet
    const ws = XLSX.utils.aoa_to_sheet(templateData);
    
    // Configurar anchos de columna
    ws['!cols'] = [
      { wch: 25 }, // nombre
      { wch: 50 }, // descripcion
      { wch: 12 }, // precio
      { wch: 15 }, // precio_original
      { wch: 12 }, // categoria
      { wch: 60 }, // imagenes
      { wch: 12 }, // es_nuevo
      { wch: 12 }, // calificacion
      { wch: 10 }  // reseñas
    ];
    
    // Configurar estilos para los encabezados
    const headerStyle = {
      font: { bold: true, color: { rgb: "FFFFFF" } },
      fill: { fgColor: { rgb: "4F46E5" } },
      alignment: { horizontal: "center", vertical: "center" },
      border: {
        top: { style: "thin", color: { rgb: "000000" } },
        bottom: { style: "thin", color: { rgb: "000000" } },
        left: { style: "thin", color: { rgb: "000000" } },
        right: { style: "thin", color: { rgb: "000000" } }
      }
    };
    
    // Aplicar estilos a los encabezados
    const headerCells = ['A1', 'B1', 'C1', 'D1', 'E1', 'F1', 'G1', 'H1', 'I1'];
    headerCells.forEach(cell => {
      if (!ws[cell]) ws[cell] = {};
      ws[cell].s = headerStyle;
    });
    
    // Estilo para las celdas de datos
    const dataStyle = {
      border: {
        top: { style: "thin", color: { rgb: "CCCCCC" } },
        bottom: { style: "thin", color: { rgb: "CCCCCC" } },
        left: { style: "thin", color: { rgb: "CCCCCC" } },
        right: { style: "thin", color: { rgb: "CCCCCC" } }
      },
      alignment: { vertical: "top", wrapText: true }
    };
    
    // Aplicar estilos a las celdas de datos
    for (let row = 2; row <= 5; row++) {
      for (let col = 1; col <= 9; col++) {
        const cellRef = XLSX.utils.encode_cell({ r: row - 1, c: col - 1 });
        if (!ws[cellRef]) ws[cellRef] = {};
        ws[cellRef].s = dataStyle;
      }
    }
    
    // Crear hoja de validaciones
    const validationData = [
      ['CATEGORÍAS VÁLIDAS', 'OPCIONES ES_NUEVO', 'CALIFICACIONES VÁLIDAS'],
      ['anillos', 'sí', '0'],
      ['collares', 'no', '1'],
      ['pulseras', 'true', '2'],
      ['aretes', 'false', '3'],
      ['', '1', '4'],
      ['', '0', '5']
    ];
    
    const validationWs = XLSX.utils.aoa_to_sheet(validationData);
    validationWs['!cols'] = [{ wch: 20 }, { wch: 20 }, { wch: 20 }];
    
    // Estilos para la hoja de validaciones
    const validationHeaderStyle = {
      font: { bold: true, color: { rgb: "FFFFFF" } },
      fill: { fgColor: { rgb: "059669" } },
      alignment: { horizontal: "center", vertical: "center" }
    };
    
    ['A1', 'B1', 'C1'].forEach(cell => {
      if (!validationWs[cell]) validationWs[cell] = {};
      validationWs[cell].s = validationHeaderStyle;
    });
    
    // Crear hoja de instrucciones
    const instructionsData = [
      ['INSTRUCCIONES PARA IMPORTAR PRODUCTOS'],
      [''],
      ['CAMPOS OBLIGATORIOS:'],
      ['• nombre: Nombre del producto (máximo 100 caracteres)'],
      ['• precio: Precio en pesos mexicanos (solo números)'],
      ['• categoria: Debe ser exactamente: anillos, collares, pulseras o aretes'],
      [''],
      ['CAMPOS OPCIONALES:'],
      ['• descripcion: Descripción detallada del producto'],
      ['• precio_original: Para mostrar descuentos (debe ser mayor al precio)'],
      ['• imagenes: URLs de imágenes separadas por comas'],
      ['• es_nuevo: Opciones válidas: sí, no, true, false, 1, 0'],
      ['• calificacion: Número del 0 al 5 (decimales permitidos)'],
      ['• reseñas: Número entero de reseñas (0 o mayor)'],
      [''],
      ['CONSEJOS:'],
      ['• Si no proporcionas imágenes, se usarán imágenes por defecto'],
      ['• Los precios deben ser números sin símbolos ($, comas, etc.)'],
      ['• Las categorías deben escribirse exactamente como se muestran'],
      ['• Puedes copiar y pegar URLs de imágenes desde internet'],
      [''],
      ['EJEMPLO DE URLs DE IMÁGENES:'],
      ['https://images.pexels.com/photos/1446624/pexels-photo-1446624.jpeg,'],
      ['https://images.pexels.com/photos/1213691/pexels-photo-1213691.jpeg']
    ];
    
    const instructionsWs = XLSX.utils.aoa_to_sheet(instructionsData);
    instructionsWs['!cols'] = [{ wch: 80 }];
    
    // Estilo para el título de instrucciones
    const titleStyle = {
      font: { bold: true, size: 16, color: { rgb: "1F2937" } },
      fill: { fgColor: { rgb: "F3F4F6" } },
      alignment: { horizontal: "center", vertical: "center" }
    };
    
    if (!instructionsWs['A1']) instructionsWs['A1'] = {};
    instructionsWs['A1'].s = titleStyle;
    
    // Agregar las hojas al workbook
    XLSX.utils.book_append_sheet(wb, ws, 'Productos');
    XLSX.utils.book_append_sheet(wb, validationWs, 'Valores Válidos');
    XLSX.utils.book_append_sheet(wb, instructionsWs, 'Instrucciones');
    
    // Descargar el archivo
    XLSX.writeFile(wb, 'plantilla_productos.xlsx');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-playfair text-2xl font-bold">Importar Productos desde Excel</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {!showPreview ? (
            <>
              {/* Upload Area */}
              <div
                onDrop={handleDrop}
                onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
                onDragLeave={() => setDragActive(false)}
                className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                  dragActive 
                    ? 'border-luxury-500 bg-luxury-50' 
                    : 'border-gray-300 hover:border-luxury-400'
                }`}
              >
                <FileSpreadsheet className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Arrastra tu archivo Excel aquí
                </h3>
                <p className="text-gray-600 mb-4">
                  o haz clic para seleccionar un archivo
                </p>
                <label className="bg-luxury-600 text-white px-6 py-2 rounded-md font-semibold hover:bg-luxury-700 transition-colors cursor-pointer inline-block">
                  Seleccionar Archivo
                  <input
                    type="file"
                    accept=".xlsx,.xls"
                    onChange={handleFileInput}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Template Download */}
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">¿No tienes una plantilla?</h4>
                <p className="text-blue-800 text-sm mb-3">
                  Descarga nuestra plantilla de Excel con el formato correcto y ejemplos.
                </p>
                <button
                  onClick={downloadTemplate}
                  className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-blue-700 transition-colors"
                >
                  Descargar Plantilla
                </button>
              </div>

              {/* Format Instructions */}
              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-3">Formato requerido:</h4>
                <div className="text-sm text-gray-700 space-y-1">
                  <p><strong>nombre:</strong> Nombre del producto (obligatorio)</p>
                  <p><strong>descripcion:</strong> Descripción del producto (opcional)</p>
                  <p><strong>precio:</strong> Precio en MXN (obligatorio, número)</p>
                  <p><strong>precio_original:</strong> Precio original para descuentos (opcional, número)</p>
                  <p><strong>categoria:</strong> anillos, collares, pulseras o aretes (obligatorio)</p>
                  <p><strong>imagenes:</strong> URLs separadas por comas (opcional)</p>
                  <p><strong>es_nuevo:</strong> true/false o sí/no (opcional)</p>
                  <p><strong>calificacion:</strong> Número del 0 al 5 (opcional, por defecto 5)</p>
                  <p><strong>reseñas:</strong> Número de reseñas (opcional, por defecto 0)</p>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Preview */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Vista previa ({previewData.length} productos)
                </h3>
                <div className="max-h-60 overflow-y-auto border rounded-lg">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Nombre</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Categoría</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Precio</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {previewData.slice(0, 10).map((product, index) => (
                        <tr key={index}>
                          <td className="px-4 py-2 text-sm text-gray-900">{product.name}</td>
                          <td className="px-4 py-2 text-sm text-gray-600 capitalize">{product.category}</td>
                          <td className="px-4 py-2 text-sm text-gray-900">
                            ${product.price.toLocaleString('es-MX')} MXN
                          </td>
                          <td className="px-4 py-2">
                            {product.isNew && (
                              <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                                Nuevo
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {previewData.length > 10 && (
                    <div className="p-3 text-center text-sm text-gray-500 bg-gray-50">
                      ... y {previewData.length - 10} productos más
                    </div>
                  )}
                </div>
              </div>

              {/* Import Actions */}
              <div className="flex gap-4">
                <button
                  onClick={handleImport}
                  disabled={isProcessing}
                  className="bg-green-600 text-white px-6 py-2 rounded-md font-semibold hover:bg-green-700 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <CheckCircle className="w-4 h-4" />
                  {isProcessing ? 'Importando...' : `Importar ${previewData.length} Productos`}
                </button>
                <button
                  onClick={() => {
                    setShowPreview(false);
                    setPreviewData([]);
                    setErrors([]);
                  }}
                  className="border border-gray-300 text-gray-700 px-6 py-2 rounded-md font-semibold hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
              </div>
            </>
          )}

          {/* Errors */}
          {errors.length > 0 && (
            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-start">
                <AlertCircle className="w-5 h-5 text-red-500 mt-0.5 mr-2 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-red-900 mb-2">Errores encontrados:</h4>
                  <ul className="text-sm text-red-800 space-y-1">
                    {errors.map((error, index) => (
                      <li key={index}>• {error}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Processing */}
          {isProcessing && (
            <div className="mt-6 flex items-center justify-center p-4">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-luxury-600 mr-3"></div>
              <span className="text-gray-600">Procesando archivo...</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExcelUploader;
