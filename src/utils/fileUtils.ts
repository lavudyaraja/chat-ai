export const processFile = async (file: File): Promise<{ content: string; type: string }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      const content = e.target?.result as string;
      const fileType = file.type;
      const fileName = file.name;
      
      // Determine file type and process accordingly
      if (fileType.includes('text') || fileName.endsWith('.txt')) {
        resolve({ content, type: 'text' });
      } else if (fileName.endsWith('.json')) {
        try {
          JSON.parse(content);
          resolve({ content, type: 'json' });
        } catch {
          resolve({ content, type: 'text' });
        }
      } else if (fileName.match(/\.(js|jsx|ts|tsx|css|html|md)$/)) {
        resolve({ content, type: 'code' });
      } else if (fileType.includes('image')) {
        resolve({ content, type: 'image' });
      } else {
        resolve({ content, type: 'unknown' });
      }
    };
    
    reader.onerror = () => reject(new Error('Failed to read file'));
    
    if (file.type.includes('image')) {
      reader.readAsDataURL(file);
    } else {
      reader.readAsText(file);
    }
  });
};

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};
