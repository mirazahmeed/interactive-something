/**
 * Generates a beautiful card image using HTML Canvas and triggers download.
 */
export function downloadCardAsImage(
  cardElementId: string,
  filename: string
): void {
  const element = document.getElementById(cardElementId);
  if (!element) return;

  // Use html2canvas-like approach with native canvas
  const canvas = document.createElement('canvas');
  const scale = 2; // Retina quality
  const rect = element.getBoundingClientRect();
  canvas.width = rect.width * scale;
  canvas.height = rect.height * scale;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.scale(scale, scale);

  // Render the element to canvas using SVG foreignObject
  const data = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${rect.width}" height="${rect.height}">
      <foreignObject width="100%" height="100%">
        <div xmlns="http://www.w3.org/1999/xhtml">
          ${element.outerHTML}
        </div>
      </foreignObject>
    </svg>
  `;

  const img = new Image();
  const svgBlob = new Blob([data], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);

  img.onload = () => {
    ctx.drawImage(img, 0, 0);
    URL.revokeObjectURL(url);

    canvas.toBlob((blob) => {
      if (blob) {
        const link = document.createElement('a');
        link.download = `${filename}.png`;
        link.href = URL.createObjectURL(blob);
        link.click();
        URL.revokeObjectURL(link.href);
      }
    }, 'image/png');
  };

  img.src = url;
}

/**
 * Generates a styled card as a data URL using pure Canvas API.
 * This works reliably across all browsers without external dependencies.
 */
export function generateCardCanvas(
  type: 'date' | 'marry',
  data: {
    date?: string;
    time?: string;
    foods?: string[];
    acceptedDate?: string;
  }
): Promise<string> {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    const width = 800;
    const height = type === 'date' ? 1000 : 900;
    const scale = 2;
    canvas.width = width * scale;
    canvas.height = height * scale;

    const ctx = canvas.getContext('2d')!;
    ctx.scale(scale, scale);

    // Background gradient
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#FFE5EC');
    gradient.addColorStop(0.3, '#FFC2D1');
    gradient.addColorStop(0.6, '#FFB3C6');
    gradient.addColorStop(1, '#FFE5EC');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Card background (centered white card)
    const cardX = 60;
    const cardY = 60;
    const cardW = width - 120;
    const cardH = height - 120;
    const radius = 30;

    ctx.beginPath();
    ctx.moveTo(cardX + radius, cardY);
    ctx.lineTo(cardX + cardW - radius, cardY);
    ctx.quadraticCurveTo(cardX + cardW, cardY, cardX + cardW, cardY + radius);
    ctx.lineTo(cardX + cardW, cardY + cardH - radius);
    ctx.quadraticCurveTo(cardX + cardW, cardY + cardH, cardX + cardW - radius, cardY + cardH);
    ctx.lineTo(cardX + radius, cardY + cardH);
    ctx.quadraticCurveTo(cardX, cardY + cardH, cardX, cardY + cardH - radius);
    ctx.lineTo(cardX, cardY + radius);
    ctx.quadraticCurveTo(cardX, cardY, cardX + radius, cardY);
    ctx.closePath();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(251, 111, 146, 0.2)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Drop shadow effect
    ctx.shadowColor = 'rgba(251, 111, 146, 0.15)';
    ctx.shadowBlur = 30;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 10;
    ctx.fill();
    ctx.shadowColor = 'transparent';

    if (type === 'date') {
      drawDateCard(ctx, width, data);
    } else {
      drawMarryCard(ctx, width, data);
    }

    // Footer
    ctx.fillStyle = 'rgba(251, 111, 146, 0.4)';
    ctx.font = '12px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Made with ❤️', width / 2, height - 35);

    resolve(canvas.toDataURL('image/png', 1.0));
  });
}

function drawDateCard(
  ctx: CanvasRenderingContext2D,
  width: number,
  data: { date?: string; time?: string; foods?: string[] }
) {
  const cx = width / 2;

  // Heart emoji at top
  ctx.font = '60px serif';
  ctx.textAlign = 'center';
  ctx.fillText('💕', cx, 150);

  // Title
  ctx.fillStyle = '#4a2033';
  ctx.font = 'bold 42px Playfair Display, Georgia, serif';
  ctx.fillText("It's a Date!", cx, 220);

  // Decorative line
  const lineGrad = ctx.createLinearGradient(cx - 60, 0, cx + 60, 0);
  lineGrad.addColorStop(0, 'transparent');
  lineGrad.addColorStop(0.5, '#FB6F92');
  lineGrad.addColorStop(1, 'transparent');
  ctx.strokeStyle = lineGrad;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 80, 248);
  ctx.lineTo(cx + 80, 248);
  ctx.stroke();

  // WHEN label
  ctx.fillStyle = '#FB6F92';
  ctx.font = 'bold 14px Inter, sans-serif';
  ctx.letterSpacing = '3px';
  ctx.fillText('📅  WHEN', cx, 300);

  // Date
  ctx.fillStyle = '#4a2033';
  ctx.font = 'bold 28px Playfair Display, Georgia, serif';
  ctx.fillText(data.date || '', cx, 340);

  // Time
  ctx.fillStyle = '#6b3a50';
  ctx.font = '22px Cormorant Garamond, Georgia, serif';
  ctx.fillText(`🕐  ${data.time || ''}`, cx, 380);

  // Divider
  ctx.strokeStyle = lineGrad;
  ctx.beginPath();
  ctx.moveTo(cx - 80, 410);
  ctx.lineTo(cx + 80, 410);
  ctx.stroke();

  // WHAT WE'RE HAVING label
  ctx.fillStyle = '#FB6F92';
  ctx.font = 'bold 14px Inter, sans-serif';
  ctx.fillText("🍽️  WHAT WE'RE HAVING", cx, 455);

  // Food items
  const foods = data.foods || [];
  const foodsPerRow = 3;
  const rows = Math.ceil(foods.length / foodsPerRow);
  const startY = 495;

  for (let row = 0; row < rows; row++) {
    const rowFoods = foods.slice(row * foodsPerRow, (row + 1) * foodsPerRow);
    const rowText = rowFoods.join('  •  ');
    ctx.fillStyle = '#4a2033';
    ctx.font = '20px Inter, sans-serif';
    ctx.fillText(rowText, cx, startY + row * 35);
  }

  // Quote
  const quoteY = startY + rows * 35 + 60;

  ctx.strokeStyle = lineGrad;
  ctx.beginPath();
  ctx.moveTo(cx - 80, quoteY - 25);
  ctx.lineTo(cx + 80, quoteY - 25);
  ctx.stroke();

  ctx.fillStyle = '#6b3a50';
  ctx.font = 'italic 18px Cormorant Garamond, Georgia, serif';
  ctx.fillText('"Every great love story has a', cx, quoteY + 10);
  ctx.fillText('first chapter. This is ours."', cx, quoteY + 40);

  // Hearts at bottom
  ctx.font = '30px serif';
  ctx.fillText('💖  💗  💕', cx, quoteY + 100);
}

function drawMarryCard(
  ctx: CanvasRenderingContext2D,
  width: number,
  data: { acceptedDate?: string }
) {
  const cx = width / 2;

  // Ring emoji
  ctx.font = '80px serif';
  ctx.textAlign = 'center';
  ctx.fillText('💍', cx, 180);

  // Title
  ctx.fillStyle = '#4a2033';
  ctx.font = 'bold 48px Playfair Display, Georgia, serif';
  ctx.fillText('She Said Yes!', cx, 270);

  // Decorative line
  const lineGrad = ctx.createLinearGradient(cx - 80, 0, cx + 80, 0);
  lineGrad.addColorStop(0, 'transparent');
  lineGrad.addColorStop(0.5, '#FB6F92');
  lineGrad.addColorStop(1, 'transparent');
  ctx.strokeStyle = lineGrad;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 100, 300);
  ctx.lineTo(cx + 100, 300);
  ctx.stroke();

  // Subtitle
  ctx.fillStyle = '#6b3a50';
  ctx.font = 'italic 24px Cormorant Garamond, Georgia, serif';
  ctx.fillText('Our forever begins today.', cx, 355);

  // Date
  ctx.fillStyle = '#FB6F92';
  ctx.font = 'bold 22px Inter, sans-serif';
  ctx.fillText(data.acceptedDate || '', cx, 410);

  // Quote
  ctx.fillStyle = '#6b3a50';
  ctx.font = 'italic 20px Cormorant Garamond, Georgia, serif';
  ctx.fillText('"Two hearts, one love,', cx, 490);
  ctx.fillText('an endless journey together."', cx, 520);

  // Decorative hearts
  ctx.font = '35px serif';
  ctx.fillText('💕  💖  💗  💘  💝', cx, 600);

  // Roses
  ctx.font = '30px serif';
  ctx.fillText('🌹  🌹  🌹', cx, 660);
}

/**
 * Download a canvas-generated card image.
 */
export async function downloadCard(
  type: 'date' | 'marry',
  data: {
    date?: string;
    time?: string;
    foods?: string[];
    acceptedDate?: string;
  },
  filename: string
) {
  const dataUrl = await generateCardCanvas(type, data);
  const link = document.createElement('a');
  link.download = `${filename}.png`;
  link.href = dataUrl;
  link.click();
}

/**
 * Print a canvas-generated card.
 */
export async function printCard(
  type: 'date' | 'marry',
  data: {
    date?: string;
    time?: string;
    foods?: string[];
    acceptedDate?: string;
  }
) {
  const dataUrl = await generateCardCanvas(type, data);
  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Print Card</title>
          <style>
            body {
              margin: 0;
              display: flex;
              justify-content: center;
              align-items: center;
              min-height: 100vh;
              background: white;
            }
            img {
              max-width: 100%;
              max-height: 100vh;
            }
            @media print {
              body { margin: 0; }
              img { max-width: 100%; page-break-inside: avoid; }
            }
          </style>
        </head>
        <body>
          <img src="${dataUrl}" onload="window.print(); window.close();" />
        </body>
      </html>
    `);
    printWindow.document.close();
  }
}
