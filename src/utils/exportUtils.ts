import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Message } from '../types';

export const exportToPDF = async (messages: Message[], filename = 'chat-conversation') => {
  const pdf = new jsPDF();
  const pageHeight = pdf.internal.pageSize.height;
  let y = 20;

  // Add title
  pdf.setFontSize(16);
  pdf.text('AI Chat Conversation', 20, y);
  y += 20;

  // Add messages
  pdf.setFontSize(10);
  messages.forEach((message, index) => {
    // Check if we need a new page
    if (y > pageHeight - 40) {
      pdf.addPage();
      y = 20;
    }

    // Add message header
    const timestamp = message.timestamp.toLocaleString();
    const sender = message.type === 'user' ? 'You' : 'Dualite Alpha';
    pdf.setFont(undefined, 'bold');
    pdf.text(`${sender} - ${timestamp}`, 20, y);
    y += 10;

    // Add message content
    pdf.setFont(undefined, 'normal');
    const lines = pdf.splitTextToSize(message.content, 170);
    lines.forEach((line: string) => {
      if (y > pageHeight - 20) {
        pdf.addPage();
        y = 20;
      }
      pdf.text(line, 20, y);
      y += 5;
    });
    y += 10;
  });

  pdf.save(`${filename}.pdf`);
};

export const exportToMarkdown = (messages: Message[], filename = 'chat-conversation') => {
  let markdown = '# AI Chat Conversation\n\n';
  
  messages.forEach((message) => {
    const timestamp = message.timestamp.toLocaleString();
    const sender = message.type === 'user' ? '👤 **You**' : '🤖 **Dualite Alpha**';
    
    markdown += `## ${sender} - ${timestamp}\n\n`;
    markdown += `${message.content}\n\n---\n\n`;
  });

  const blob = new Blob([markdown], { type: 'text/markdown' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${filename}.md`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

export const exportToText = (messages: Message[], filename = 'chat-conversation') => {
  let text = 'AI Chat Conversation\n\n';
  
  messages.forEach((message) => {
    const timestamp = message.timestamp.toLocaleString();
    const sender = message.type === 'user' ? 'You' : 'Dualite Alpha';
    
    text += `${sender} - ${timestamp}\n`;
    text += `${message.content}\n\n`;
    text += '---\n\n';
  });

  const blob = new Blob([text], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${filename}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
