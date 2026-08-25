export type Faq = { q: string; a: string };
export type ToolKey = "imageToPdf" | "pdfTools" | "photoResize" | "cvMaker" | "qrScanner";
export type ToolInfo = {
  heading: string;
  intro: string;
  steps: string[];
  features: { title: string; body: string }[];
  useCases: string[];
  privacy: string;
  cta: string;
  faqs: Faq[];
};

export const toolMeta: Record<ToolKey, { path: string; name: string; blurb: string }> = {
  imageToPdf: {
    path: "/image-to-pdf",
    name: "Image to PDF",
    blurb: "Turn JPG, PNG or WebP pictures into one ordered PDF document.",
  },
  pdfTools: {
    path: "/pdf-tools",
    name: "PDF Tools",
    blurb: "Merge, split, compress PDFs and export pages as images.",
  },
  photoResize: {
    path: "/photo-resize",
    name: "Photo Resize",
    blurb: "Resize and compress photos to exact pixel sizes or presets.",
  },
  cvMaker: {
    path: "/cv-maker",
    name: "CV Maker",
    blurb: "Build a professional CV section by section and export a PDF.",
  },
  qrScanner: {
    path: "/qr-scanner",
    name: "QR Scanner",
    blurb: "Scan QR codes with the camera or read them from an image.",
  },
};

export const toolContent: Record<ToolKey, ToolInfo> = {
  imageToPdf: {
    heading: "Image to PDF converter — JPG and PNG to PDF in your browser",
    features: [
      { title: "Multi-page ordering", body: "Add as many pictures as you need and move each one up or down until the page order matches the document you are recreating." },
      { title: "Automatic A4 page fitting", body: "Every image is centred on an A4 page with its aspect ratio preserved, so portrait scans and landscape screenshots both stay undistorted." },
      { title: "Optional compression", body: "A single switch re-encodes the pictures before they enter the PDF, which is the difference between a 20 MB email attachment and a 2 MB one." },
      { title: "Custom file name", body: "Name the document before you generate it so the downloaded file is already labelled for the office, university or portal you are sending it to." },
    ],
    useCases: [
      "Combining photos of a CNIC, passport or degree into one attachment for an online application.",
      "Turning phone photos of printed forms into a PDF a scanner would normally produce.",
      "Bundling receipts or bills into a single monthly expense document.",
      "Sending several design mockups or screenshots to a client as one reviewable file.",
    ],
    privacy: "Conversion uses an open-source PDF library that runs inside the browser tab. The pictures are never uploaded, there is no account, and the finished PDF is stored only in your own browser storage until you delete it.",
    cta: "Ready to convert? Add your first image above and download the PDF in seconds.",
    intro:
      "The Image to PDF tool turns one or more pictures — photos of documents, scans, receipts or screenshots — into a single PDF file. You can arrange the pages in the order you want, remove any picture you no longer need, give the document a file name, and optionally compress the images so the PDF is easier to email or upload. Everything is done by your browser on your own device.",
    steps: [
      "Tap \"Add images\" and select the photos you want to include.",
      "Reorder pages with the up and down arrows, or remove any image you do not need.",
      "Type a file name for the PDF and choose whether to compress the images.",
      "Press the generate button and wait for the PDF to be created.",
      "Download or share the PDF — a copy is also kept in My Files on your device.",
    ],
    faqs: [
      {
  q: "Which image formats can I use?",
  a: "Any image your browser can open works, including JPG, PNG, WebP and usually HEIC on newer phones. Each picture becomes one page in the PDF.",
      },
      {
  q: "Which image formats can I use?",
  a: "You can use JPG, JPEG, PNG and WebP images. HEIC/HEIF files may not work on every browser or device, so if a HEIC photo is not accepted, convert it to JPG or PNG first.",
      }, 
      {
  q: "How many images can I combine?",
  a: "You can combine multiple images in one PDF, but there is a practical limit based on your device memory and image sizes. For best performance on a phone, use a reasonable number of images at a time. If processing becomes slow, split the images into two or more PDFs.",
      },
      {
        q: "What does the compress option change?",
        a: "It re-encodes each picture at a smaller size and slightly lower JPEG quality before it is placed in the PDF, which usually reduces the file size a lot with little visible difference.",
      },
      {
        q: "Where does the finished PDF go?",
        a: "You can download or share it immediately, and it is also saved to My Files, which uses your browser's local storage.",
      },
    ],
  },
  pdfTools: {
    heading: "Free online PDF tools — merge, split, compress and convert",
    features: [
      { title: "Merge in your chosen order", body: "Add several PDFs and they are joined in the order you select them, keeping the internal page order of each file." },
      { title: "Page-range split", body: "Enter a range such as 2-5 and get a new PDF with only those pages, leaving the source file untouched." },
      { title: "Quality-based compression", body: "Scanned pages are re-rendered at a quality you control, which is where the biggest size reductions come from." },
      { title: "PDF to images", body: "Each page is rendered as a JPEG you can download separately — handy when a portal only accepts pictures." },
    ],
    useCases: [
      "Merging a covering letter, CV and certificates into one application PDF.",
      "Extracting only the pages of a contract that need signing.",
      "Shrinking a scanned document that is too large for an upload limit.",
      "Pulling a single page out of a report to share as an image in a chat.",
    ],
    privacy: "All four operations run locally with pdf-lib and pdf.js in your browser. Nothing is transmitted to a server, so confidential contracts and identity documents stay on your device.",
    cta: "Pick the tab you need above, add your file, and download the result right away.",
    intro:
      "PDF Tools brings four common PDF jobs together in one page: merge several PDFs into one document, split out a range of pages, compress a large PDF, and convert PDF pages into image files. Pick a tab, add your file or files, and the work is done locally in the browser.",
    steps: [
      "Choose the tab for the job you need: Merge, Split, Compress or To images.",
      "Select the PDF file — or several files, when merging.",
      "Set the options for that job, such as the page range to split or the quality for compression.",
      "Run the action and wait for processing to finish.",
      "Download the result, which is also stored in My Files.",
    ],
    faqs: [
      {
        q: "How do I split only certain pages?",
        a: "Open the Split tab and enter a page range such as 2-5. The tool creates a new PDF containing just those pages and leaves the original untouched.",
      },
      {
        q: "Why is my compressed PDF still large?",
        a: "Compression works by re-encoding page images at lower quality. A PDF that is mostly text is already efficient, so the saving can be small. Lowering the quality slider further usually helps for scanned documents.",
      },
      {
        q: "Can I open password-protected PDFs?",
        a: "No. Encrypted or password-protected PDFs cannot be read by the tool; remove the protection first in the app that created the file.",
      },
      {
        q: "What format are the exported page images?",
        a: "Pages are rendered as JPEG images, one per page, which you can download individually.",
      },
      {
        q: "Does merging keep the page order?",
        a: "Yes — files are merged in the order you add them, and the pages inside each file keep their original order.",
      },
    ],
  },
  photoResize: {
    heading: "Resize and compress photos online — exact pixel sizes",
    features: [
      { title: "Preset and custom sizes", body: "Choose passport, CNIC, HD, Full HD or Instagram square, or type any width and height in pixels." },
      { title: "Aspect ratio lock", body: "Keep the lock on and the second dimension follows automatically, so faces and text are never stretched." },
      { title: "Live file-size feedback", body: "The result panel shows the new size in kilobytes, so you can retry at a lower quality until you fit an upload limit." },
      { title: "Quality slider", body: "Trade sharpness against file size in 5% steps instead of guessing with a fixed export setting." },
    ],
    useCases: [
      "Meeting the strict photo dimensions of government and university application forms.",
      "Getting a picture under a 100 KB or 200 KB upload cap.",
      "Preparing lighter images so a website or product listing loads faster.",
      "Cropping-free downscaling of camera photos before sharing them on WhatsApp or email.",
    ],
    privacy: "Resizing happens on an HTML canvas inside your browser. The original file is never modified and never leaves the device; only the copy you download exists afterwards.",
    cta: "Upload a photo above, choose a size, and download the resized version instantly.",
    intro:
      "Photo Resize changes the pixel dimensions of a picture and lets you control its JPEG quality, which is useful for online application forms, ID photos and website uploads that limit image size. You can type exact width and height values, pick a preset such as passport or Full HD, and keep the aspect ratio locked so the photo is not stretched.",
    steps: [
      "Upload the photo you want to resize.",
      "Choose a preset size, or type your own width and height in pixels.",
      "Keep \"Maintain aspect ratio\" ticked if you do not want the image stretched.",
      "Adjust the compression quality slider to balance sharpness against file size.",
      "Press resize, then download the result from the preview below.",
    ],
    faqs: [
      {
        q: "Which preset should I use for a passport photo?",
        a: "The 413 × 531 preset matches the common 35 × 45 mm passport photo at 300 DPI. Always check the exact requirement of the form you are filling in.",
      },
      {
        q: "How do I reduce a photo to a specific file size?",
        a: "Lower the compression quality and, if needed, the pixel dimensions. The result panel shows the new file size so you can try again until it fits the limit.",
      },
      {
        q: "Will resizing reduce quality?",
        a: "Making a photo smaller loses some detail, and JPEG compression adds a little more. Enlarging beyond the original dimensions cannot add detail that was never captured.",
      },
      {
        q: "Is the original photo changed?",
        a: "No. The original file on your device is left as it is; the tool creates a new resized copy.",
      },
      {
        q: "What format is the output?",
        a: "Resized photos are saved as JPEG, which keeps files small and is accepted by nearly every upload form.",
      },
    ],
  },
  cvMaker: {
    heading: "Free online CV maker — build and download a professional CV",
    features: [
      { title: "Complete section set", body: "Personal info, summary, education, experience, skills, languages and references, each with add and remove controls." },
      { title: "Three templates", body: "Modern, Classic and Minimal layouts render the same data in different styles without retyping anything." },
      { title: "Live preview", body: "See the page as it will print before you export, so you can tighten wording that overflows." },
      { title: "Saved draft", body: "Your entries stay in browser storage, so you can close the tab and continue the CV later." },
    ],
    useCases: [
      "Writing a first CV for a job or internship application in Pakistan or abroad.",
      "Refreshing an existing CV quickly when a vacancy closes the same week.",
      "Producing a formal, single-column CV for government or academic applications.",
      "Keeping several versions by exporting a PDF for each role you target.",
    ],
    privacy: "Your name, contact details and employment history are held in your browser's local storage and the PDF is generated on your device with jsPDF. Nothing is submitted to any server and there is no sign-up.",
    cta: "Start with your personal details above and download a print-ready CV PDF when you are done.",
    intro:
      "CV Maker helps you write a clear, professional CV section by section: personal information, a short summary, education, work experience, skills, languages and references. You choose one of three templates, preview how it looks, and download a print-ready PDF. Your draft stays in your browser so you can come back and edit it later.",
    steps: [
      "Fill in your personal details and a short professional summary.",
      "Add education, experience, skills, languages and references entries as needed.",
      "Pick a template — Modern, Classic or Minimal.",
      "Use the preview to check the layout and fix any spacing or wording.",
      "Download the PDF, which is also kept in My Files.",
    ],
    faqs: [
      {
        q: "Is my CV information sent anywhere?",
        a: "No. What you type is saved in your browser's local storage and the PDF is generated on your device.",
      },
      {
        q: "Will my draft still be there tomorrow?",
        a: "Yes, as long as you use the same browser and do not clear its data for this site.",
      },
      {
        q: "How long should a CV be?",
        a: "For most roles one to two pages is enough. Keep the summary short and describe each job with a few specific, results-focused lines.",
      },
      {
        q: "Can I edit the PDF afterwards?",
        a: "The PDF is final output. To change something, edit the fields here and download again — that keeps the layout consistent.",
      },
      {
        q: "Which template should I choose?",
        a: "Modern suits creative and tech roles, Classic works well for formal and government applications, and Minimal is a safe, text-focused option for any field.",
      },
    ],
  },
  qrScanner: {
    heading: "Online QR code scanner — camera or image upload",
    features: [
      { title: "Live camera scanning", body: "The rear camera is used where available and frames are decoded continuously until a code is found." },
      { title: "Image upload fallback", body: "No camera or a code already saved as a screenshot? Upload the picture and it is decoded the same way." },
      { title: "Copy and open", body: "Decoded text can be copied in one tap, and web addresses get an explicit open-link button." },
      { title: "Works on any text payload", body: "Wi-Fi details, contact cards, payment strings and plain text are all shown exactly as encoded." },
    ],
    useCases: [
      "Reading a QR code printed on a poster, bill or restaurant menu.",
      "Decoding a code from a screenshot someone sent you.",
      "Checking where a code actually points before opening it on your phone.",
      "Copying a Wi-Fi password or reference number encoded in a code.",
    ],
    privacy: "Camera frames are analysed by the open-source jsQR library inside the page and are never recorded, stored or uploaded. Camera access is requested only when you press start and stops as soon as you leave or press stop.",
    cta: "Press start camera above, or upload a QR image, and read the result immediately.",
    intro:
      "The QR Scanner reads QR codes using your device camera or from an image you already have, such as a screenshot or a photo of a poster. When a code is detected, the text is shown so you can copy it, and if it is a web address you can open it in a new tab.",
    steps: [
      "Press \"Start camera\" and allow camera access, or choose \"Upload QR\" to use a saved image.",
      "Hold the code inside the frame until it is detected.",
      "Read the decoded text shown in the result panel.",
      "Copy the text, or open it directly if it is a link.",
    ],
    faqs: [
      {
        q: "The camera does not start — what should I do?",
        a: "Camera access needs your permission and a secure (https) connection. Check the browser's site permissions, or use the upload option with a photo of the code instead.",
      },
      {
        q: "Is my camera video recorded?",
        a: "No. Frames are analysed in the browser to look for a code and are never saved or uploaded.",
      },
      {
        q: "Why is my code not being recognised?",
        a: "Blurry, dark, angled or partly covered codes are hard to read. Improve the lighting, hold the phone steady, and make sure the whole code is visible.",
      },
      {
        q: "Can it scan barcodes too?",
        a: "This tool is built for QR codes. Ordinary product barcodes are a different format and are not supported.",
      },
      {
        q: "Should I trust links from a QR code?",
        a: "Always check the address before opening it. QR codes can point anywhere, including fake payment or login pages.",
      },
    ],
  },
};
