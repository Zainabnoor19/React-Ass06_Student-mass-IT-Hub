import React, { useState } from 'react';
import { Download } from 'lucide-react';
import saylaniLogo from '../assets/Logo.png';

const VolunteerIDCard = ({ volunteer }) => {
  const [downloading, setDownloading] = useState(false);

  const generateCardNumber = () => {
    const prefix = 'VOL';
    const year = new Date().getFullYear();
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `${prefix}-${year}-${random}`;
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-PK', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const getExpiryDate = () => {
    const date = new Date();
    date.setFullYear(date.getFullYear() + 1);
    return formatDate(date);
  };

  // Convert image URL to base64 for HTML
  const getImageBase64 = (url) => {
    return url; // Return the URL directly, it will work in HTML
  };

  const downloadIDCard = async () => {
    setDownloading(true);
    
    try {
      const cardNumber = generateCardNumber();
      
      // Get logo as base64
      const logoResponse = await fetch(saylaniLogo);
      const logoBlob = await logoResponse.blob();
      const logoBase64 = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.readAsDataURL(logoBlob);
      });

      // Get volunteer photo if exists
      let photoBase64 = '';
      if (volunteer.image_url) {
        try {
          const photoResponse = await fetch(volunteer.image_url);
          const photoBlob = await photoResponse.blob();
          photoBase64 = await new Promise((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result);
            reader.readAsDataURL(photoBlob);
          });
        } catch (error) {
          console.error('Error loading photo:', error);
        }
      }

      const cardHTML = `
        <!DOCTYPE html>
        <html>
        <head>
          <title>Saylani Volunteer ID Card</title>
          <style>
            * { 
              margin: 0; 
              padding: 0; 
              box-sizing: border-box; 
            }
            
            body {
              font-family: 'Arial', sans-serif;
              background: #f0f2f5;
              display: flex;
              justify-content: center;
              align-items: center;
              min-height: 100vh;
              padding: 20px;
            }
            
            .card {
              width: 350px;
              background: white;
              border-radius: 20px;
              overflow: hidden;
              box-shadow: 0 10px 30px rgba(0,0,0,0.2);
              position: relative;
            }
            
            /* Header with Saylani Blue */
            .header {
              background: #0066b3;
              padding: 25px 20px 40px 20px;
              text-align: center;
              position: relative;
            }
            
            .logo {
              width: 100px;
              height: auto;
              margin-bottom: 10px;
              background: white;
              padding: 5px;
              border-radius: 10px;
            }
            
            .card-title {
              color: white;
              font-size: 16px;
              font-weight: bold;
              letter-spacing: 1px;
              text-transform: uppercase;
            }
            
            /* Photo Section */
            .photo-section {
              text-align: center;
              margin-top: -40px;
              position: relative;
              z-index: 2;
            }
            
            .photo {
              width: 100px;
              height: 100px;
              border-radius: 50%;
              border: 4px solid #8dc63f;
              background: #f0f0f0;
              margin: 0 auto;
              overflow: hidden;
              box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            }
            
            .photo img {
              width: 100%;
              height: 100%;
              object-fit: cover;
            }
            
            .photo-placeholder {
              width: 100%;
              height: 100%;
              background: linear-gradient(135deg, #0066b3, #004d8a);
              color: white;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 36px;
              font-weight: bold;
            }
            
            .name {
              text-align: center;
              font-size: 20px;
              font-weight: bold;
              margin: 10px 0 5px;
              color: #333;
            }
            
            /* Card Body */
            .body {
              padding: 20px;
            }
            
            .info-row {
              display: flex;
              padding: 8px 0;
              border-bottom: 1px dashed #e0e0e0;
            }
            
            .info-row:last-child {
              border-bottom: none;
            }
            
            .label {
              width: 80px;
              font-size: 12px;
              color: #666;
              font-weight: bold;
            }
            
            .value {
              flex: 1;
              font-size: 14px;
              font-weight: 600;
              color: #333;
            }
            
            /* Card Number */
            .card-number {
              text-align: center;
              font-family: monospace;
              font-size: 14px;
              font-weight: bold;
              color: #0066b3;
              padding: 10px;
              background: #f0f7ff;
              margin: 10px 20px;
              border-radius: 8px;
              letter-spacing: 1px;
            }
            
            /* Footer with Saylani Green */
            .footer {
              background: #8dc63f;
              padding: 15px;
              text-align: center;
              color: white;
              font-size: 12px;
              font-weight: bold;
            }
            
            .validity {
              display: flex;
              justify-content: space-between;
              padding: 10px 20px;
              background: #f8f9fa;
              font-size: 11px;
              color: #666;
            }
            
            /* Watermark */
            .watermark {
              position: absolute;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%) rotate(-45deg);
              opacity: 0.1;
              font-size: 60px;
              font-weight: bold;
              color: #0066b3;
              pointer-events: none;
            }
          </style>
        </head>
        <body>
          <div class="card">
            <!-- Watermark -->
            <div class="watermark">SAYLANI</div>
            
            <!-- Header with Logo -->
            <div class="header">
              <img src="${logoBase64}" alt="Saylani Logo" class="logo">
              <div class="card-title">Volunteer ID Card</div>
            </div>
            
            <!-- Photo Section -->
            <div class="photo-section">
              <div class="photo">
                ${photoBase64 ? 
                  `<img src="${photoBase64}" alt="${volunteer.name}">` : 
                  `<div class="photo-placeholder">${volunteer.name.charAt(0).toUpperCase()}</div>`
                }
              </div>
              <div class="name">${volunteer.name}</div>
            </div>
            
            <!-- Card Body -->
            <div class="body">
              <div class="info-row">
                <div class="label">Roll No:</div>
                <div class="value">${volunteer.roll_no}</div>
              </div>
              <div class="info-row">
                <div class="label">Event:</div>
                <div class="value">${volunteer.event}</div>
              </div>
              <div class="info-row">
                <div class="label">Hours:</div>
                <div class="value">${volunteer.hours}</div>
              </div>
            </div>
            
            <!-- Card Number -->
            <div class="card-number">
              ${cardNumber}
            </div>
            
            <!-- Validity -->
            <div class="validity">
              <span>Issued: ${formatDate(volunteer.created_at)}</span>
              <span>Valid: ${getExpiryDate()}</span>
            </div>
            
            <!-- Footer -->
            <div class="footer">
              Saylani Welfare International Trust
            </div>
          </div>
        </body>
        </html>
      `;

      // Download HTML file
      const blob = new Blob([cardHTML], { type: 'text/html' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Saylani_ID_${volunteer.name.replace(/\s+/g, '_')}.html`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);

    } catch (error) {
      console.error('Error generating ID card:', error);
      alert('Error generating ID card. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <button
      onClick={downloadIDCard}
      disabled={downloading}
      className="flex items-center gap-2 px-4 py-2 bg-[#0066b3] text-white rounded-xl text-xs font-bold hover:bg-[#005291] transition-colors disabled:opacity-50"
    >
      <Download size={14} />
      {downloading ? 'Generating...' : 'Download ID Card'}
    </button>
  );
};

export default VolunteerIDCard;