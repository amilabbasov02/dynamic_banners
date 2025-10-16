import { NextResponse } from 'next/server';
import JSZip from 'jszip';
import path from 'path';
import fs from 'fs/promises';

// Helper function to generate the HTML content
const generateHtml = (banner) => {
  return `
<html>
<head>
    <meta charset="utf-8">
    <meta name="ad.size" content="width=${banner.width},height=${banner.height}">
    <title>biopet.az</title>
    <meta name="viewport" content="user-scalable=no, initial-scale=1.0, maximum-scale=1.0, width=device-width">
    <link media="screen" href="css/style.css" type="text/css" rel="stylesheet">
    <script type="text/javascript" src="js/jquery.js"></script>
    <style>
      .modalcontent {
        background-color: ${banner.backgroundColor} !important;
        border: 1px solid ${banner.borderColor} !important;
      }
      .brand {
        color: ${banner.brandColor} !important;
      }
      .product_name {
        color: ${banner.productNameColor} !important;
      }
      .barterbut .bc {
        color: ${banner.priceColor} !important;
      }
      .bfr_price {
        color: ${banner.oldPriceColor} !important;
      }
       .bfr_price span::after {
        background-color: ${banner.oldPriceColor} !important;
      }
    </style>
</head>
<body>
    <div class="modalcontent barmodal" style="width:${banner.width}px; height:${banner.height}px;">
        <div class="barters">
            <div class="bnr_items">
                <div class="kontakt_logo">
                    <a href="${banner.logo.url}" target="_blank"><img src="${banner.logo.src}" alt="Logo"></a>
                </div>
                <div class="bnr_itm_row">
                    ${banner.products.map(product => `
                    <a class="bnr_itm_col" href="${product.url}" target="_blank">
                        <div class="b_inner">
                            <div class="bartervr">
                                <div class="flip-card-front">
                                    <img src="${product.image}" alt="${product.name}">
                                </div>
                                <div class="full_img">
                                    <div class="flip-content">
                                        <img src="${product.image}" alt="${product.name}">
                                    </div>
                                </div>
                                <div class="barterinfo">
                                    ${product.oldPrice ? `<div class="bfr_price"><span>${product.oldPrice} ₼</span></div>` : ''}
                                    <div class="barterbut">
                                        <div class="bc"><span>${product.price} ₼</span></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="b_inner">
                            <h2 class="brand">${product.brand}</h2>
                            <p class="product_name">${product.name}</p>
                        </div>
                    </a>
                    `).join('')}
                </div>
            </div>
        </div>
    </div>
    <script>
        // The original scripts can be added here if needed
    </script>
</body>
</html>
  `;
};

// Helper function to add files from a directory to the zip
async function addDirectoryToZip(zip, dirPath, zipPath) {
    const files = await fs.readdir(dirPath);
    for (const file of files) {
        const filePath = path.join(dirPath, file);
        const zipFilePath = path.join(zipPath, file);
        const stats = await fs.stat(filePath);
        if (stats.isDirectory()) {
            await addDirectoryToZip(zip, filePath, zipFilePath);
        } else {
            const content = await fs.readFile(filePath);
            zip.file(zipFilePath, content);
        }
    }
}

export async function POST(request) {
  try {
    const bannerData = await request.json();
    const zip = new JSZip();

    // Create a root folder for the banner
    const bannerFolder = zip.folder('banner');

    // Generate and add the index.html file
    const htmlContent = generateHtml(bannerData);
    bannerFolder.file('index.html', htmlContent);

    // Define source paths
    const appDir = path.join(process.cwd(), 'app');
    const publicDir = path.join(process.cwd(), 'public');
    
    const cssFilePath = path.join(appDir, 'style.css');
    const jsDir = path.join(publicDir, 'js');
    const fontsDir = path.join(publicDir, 'fonts');
    const imagesDir = path.join(publicDir, 'images');

    // Add css file to the zip
    const cssContent = await fs.readFile(cssFilePath);
    bannerFolder.file('css/style.css', cssContent);

    // Add other directories to the zip
    await addDirectoryToZip(bannerFolder, jsDir, 'js');
    await addDirectoryToZip(bannerFolder, fontsDir, 'fonts');
    await addDirectoryToZip(bannerFolder, imagesDir, 'images');

    // Generate the zip file
    const zipContent = await zip.generateAsync({ type: 'nodebuffer' });

    // Return the zip file as a response
    return new NextResponse(zipContent, {
      status: 200,
      headers: {
        'Content-Disposition': `attachment; filename="${bannerData.id || 'banner'}.zip"`,
        'Content-Type': 'application/zip',
      },
    });
  } catch (error) {
    console.error('Error creating zip file:', error);
    return new NextResponse('Error creating zip file', { status: 500 });
  }
}