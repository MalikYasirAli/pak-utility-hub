export type Faq = { q: string; a: string };

export type ToolKey =
  | "imageToPdf"
  | "pdfTools"
  | "photoResize"
  | "cvMaker"
  | "qrScanner";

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

export const toolMeta: Record<
  ToolKey,
  { path: string; name: string; blurb: string }
> = {
  imageToPdf: {
    path: "/image-to-pdf",
    name: "Image to PDF",
    blurb:
      "Turn JPG, PNG or WebP pictures into one ordered PDF document.",
  },

  pdfTools: {
    path: "/pdf-tools",
    name: "PDF Tools",
    blurb:
      "Merge, split, compress PDFs and export pages as images.",
  },

  photoResize: {
    path: "/photo-resize",
    name: "Photo Resize",
    blurb:
      "Resize and compress photos to exact pixel sizes or presets.",
  },

  cvMaker: {
    path: "/cv-maker",
    name: "CV Maker",
    blurb:
      "Build a professional CV section by section, choose from 25 templates and export a PDF.",
  },

  qrScanner: {
    path: "/qr-scanner",
    name: "QR Scanner",
    blurb:
      "Scan QR codes with the camera or read them from an image.",
  },
};

export const toolContent: Record<ToolKey, ToolInfo> = {
  imageToPdf: {
    heading:
      "Image to PDF converter — JPG and PNG to PDF in your browser",

    features: [
      {
        title: "Multi-page ordering",
        body:
          "Add as many pictures as you need and move each one up or down until the page order matches the document you are recreating.",
      },
      {
        title: "Automatic A4 page fitting",
        body:
          "Every image is centred on an A4 page with its aspect ratio preserved, so portrait scans and landscape screenshots stay undistorted.",
      },
      {
        title: "Optional compression",
        body:
          "A single switch re-encodes the pictures before they enter the PDF, helping reduce the final document size for email or upload limits.",
      },
      {
        title: "Custom file name",
        body:
          "Name the document before you generate it so the downloaded file is already labelled for the office, university or portal you are sending it to.",
      },
    ],

    useCases: [
      "Combining photos of a CNIC, passport or degree into one attachment for an online application.",
      "Turning phone photos of printed forms into a PDF a scanner would normally produce.",
      "Bundling receipts or bills into a single monthly expense document.",
      "Sending several design mockups or screenshots to a client as one reviewable file.",
    ],

    privacy:
      "Conversion uses an open-source PDF library that runs inside the browser tab. The pictures are never uploaded, there is no account, and the finished PDF is stored only in your own browser storage until you delete it.",

    cta:
      "Ready to convert? Add your first image above and download the PDF in seconds.",

    intro:
      "The Image to PDF tool turns one or more pictures — photos of documents, scans, receipts or screenshots — into a single PDF file. You can arrange the pages in the order you want, remove pictures you no longer need, give the document a file name, and optionally compress the images so the PDF is easier to email or upload. Everything is done by your browser on your own device.",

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
        a:
          "You can use JPG, JPEG, PNG and WebP images. HEIC/HEIF files may not work on every browser or device, so if a HEIC photo is not accepted, convert it to JPG or PNG first.",
      },
      {
        q: "How many images can I combine?",
        a:
          "You can combine multiple images in one PDF, but there is a practical limit based on your device memory and image sizes. For best performance on a phone, use a reasonable number of images at a time. If processing becomes slow, split the images into two or more PDFs.",
      },
      {
        q: "What does the compress option change?",
        a:
          "It re-encodes each picture at a smaller size and slightly lower JPEG quality before it is placed in the PDF, which usually reduces the file size with little visible difference.",
      },
      {
        q: "Where does the finished PDF go?",
        a:
          "You can download or share it immediately, and it is also saved to My Files, which uses your browser's local storage.",
      },
    ],
  },

  pdfTools: {
    heading:
      "Free online PDF tools — merge, split, compress and convert",

    features: [
      {
        title: "Merge in your chosen order",
        body:
          "Add several PDFs and they are joined in the order you select them, keeping the internal page order of each file.",
      },
      {
        title: "Page-range split",
        body:
          "Enter a range such as 2-5 and get a new PDF with only those pages, leaving the source file untouched.",
      },
      {
        title: "Quality-based compression",
        body:
          "Scanned pages are re-rendered at a quality you control, which is where the biggest size reductions come from.",
      },
      {
        title: "PDF to images",
        body:
          "Each page is rendered as a JPEG you can download separately — handy when a portal only accepts pictures.",
      },
    ],

    useCases: [
      "Merging a covering letter, CV and certificates into one application PDF.",
      "Extracting only the pages of a contract that need signing.",
      "Shrinking a scanned document that is too large for an upload limit.",
      "Pulling a single page out of a report to share as an image in a chat.",
    ],

    privacy:
      "All four operations run locally with pdf-lib and pdf.js in your browser. Nothing is transmitted to a server, so confidential contracts and identity documents stay on your device.",

    cta:
      "Pick the tab you need above, add your file, and download the result right away.",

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
        a:
          "Open the Split tab and enter a page range such as 2-5. The tool creates a new PDF containing just those pages and leaves the original untouched.",
      },
      {
        q: "Why is my compressed PDF still large?",
        a:
          "Compression works by re-encoding page images at lower quality. A PDF that is mostly text is already efficient, so the saving can be small. Lowering the quality slider further usually helps for scanned documents.",
      },
      {
        q: "Can I open password-protected PDFs?",
        a:
          "No. Encrypted or password-protected PDFs cannot be read by the tool; remove the protection first in the app that created the file.",
      },
      {
        q: "What format are the exported page images?",
        a:
          "Pages are rendered as JPEG images, one per page, which you can download individually.",
      },
      {
        q: "Does merging keep the page order?",
        a:
          "Yes — files are merged in the order you add them, and the pages inside each file keep their original order.",
      },
    ],
  },

  photoResize: {
    heading:
      "Resize and compress photos online — exact pixel sizes",

    features: [
      {
        title: "Preset and custom sizes",
        body:
          "Choose passport, CNIC, HD, Full HD or Instagram square, or type any width and height in pixels.",
      },
      {
        title: "Aspect ratio lock",
        body:
          "When enabled while editing dimensions, the second value follows to preserve proportions. Presets use exact dimensions and may stretch a photo with a different aspect ratio; this tool does not crop.",
      },
      {
        title: "Live file-size feedback",
        body:
          "The result panel shows the new size in kilobytes, so you can retry at a lower quality until you fit an upload limit.",
      },
      {
        title: "Quality slider",
        body:
          "Trade sharpness against file size in 5% steps instead of guessing with a fixed export setting.",
      },
    ],

    useCases: [
      "Meeting the strict photo dimensions of government and university application forms.",
      "Getting a picture under a 100 KB or 200 KB upload cap.",
      "Preparing lighter images so a website or product listing loads faster.",
      "Cropping-free downscaling of camera photos before sharing them on WhatsApp or email.",
    ],

    privacy:
      "Resizing happens on an HTML canvas inside your browser. The original file is never modified and never leaves the device; only the copy you download exists afterwards.",

    cta:
      "Upload a photo above, choose a size, and download the resized version instantly.",

    intro:
      "Photo Resize changes the pixel dimensions of a picture and lets you control its JPEG quality, which is useful for online application forms, ID photos and website uploads that limit image size. You can type exact width and height values or select a preset. Presets do not crop; when their aspect ratio differs from the original photo, the result may look stretched.",

    steps: [
      "Upload the photo you want to resize.",
      "Choose a preset size, or type your own width and height in pixels. Presets use exact dimensions and may stretch photos with a different aspect ratio.",
      "To preserve proportions, enable \"Maintain aspect ratio\" and adjust one dimension manually; the resulting size may differ from the preset.",
      "Adjust the compression quality slider to balance sharpness against file size.",
      "Press resize, then download the result from the preview below.",
    ],

    faqs: [
      {
        q: "Which preset should I use for a passport photo?",
        a:
          "The 413 × 531 preset matches the common 35 × 45 mm passport photo at 300 DPI. Always check the exact requirement of the form you are filling in.",
      },
      {
        q: "Why might a preset stretch my photo?",
        a:
          "Presets set an exact width and height, and the tool fills those dimensions without cropping. If that ratio differs from the original photo, it may look stretched. Enable Maintain aspect ratio and adjust one dimension manually to preserve proportions; the final dimensions may then differ from the preset.",
      },
      {
        q: "How do I reduce a photo to a specific file size?",
        a:
          "Lower the compression quality and, if needed, the pixel dimensions. The result panel shows the new file size so you can try again until it fits the limit.",
      },
      {
        q: "Will resizing reduce quality?",
        a:
          "Making a photo smaller loses some detail, and JPEG compression adds a little more. Enlarging beyond the original dimensions cannot add detail that was never captured.",
      },
      {
        q: "Is the original photo changed?",
        a:
          "No. The original file on your device is left as it is; the tool creates a new resized copy.",
      },
      {
        q: "What format is the output?",
        a:
          "Resized photos are saved as JPEG, which keeps files small and is accepted by nearly every upload form.",
      },
    ],
  },

  /* =====================================================
     CV MAKER
  ===================================================== */

  cvMaker: {
    heading:
      "Free online CV maker — create a professional CV with 25 templates",

    features: [
      {
        title: "Complete CV sections",
        body:
          "Add personal information, a professional summary, work experience, education, skills, languages and references in one guided CV builder.",
      },
      {
        title: "25 professional templates",
        body:
          "Choose from 25 distinct CV designs, including classic, executive, corporate, modern, clean, sidebar, ATS-friendly, academic, student, creative and premium styles.",
      },
      {
        title: "Live CV preview",
        body:
          "Preview your CV before downloading it so you can check the layout, spacing, text size and overall appearance.",
      },
      {
        title: "CV customization",
        body:
          "Adjust text alignment, text sizes, colors and manual positioning when you want more control over the final design.",
      },
      {
        title: "Saved local draft",
        body:
          "Your CV draft is saved in this browser's local storage so you can return later and continue editing without creating an account.",
      },
      {
        title: "PDF download",
        body:
          "Generate a PDF version of your completed CV directly on your device and download it when you are ready to use it.",
      },
    ],

    useCases: [
      "Creating a first CV for a job or internship application.",
      "Preparing a professional CV for applications in Pakistan or abroad.",
      "Creating an ATS-friendly CV for online job applications.",
      "Making an academic CV for education, research or university applications.",
      "Preparing a student or fresh-graduate CV when professional experience is limited.",
      "Creating different CV versions for different jobs by changing the information and exporting a new PDF.",
    ],

    privacy:
      "Your CV information is stored in your browser's local storage and the PDF is generated on your device with jsPDF. The CV Maker does not require an account and the information entered into the form is not submitted to a server by the CV generation process.",

    cta:
      "Enter your information above, choose a professional template, preview your CV and download the finished PDF.",

    intro:
      "CV Maker helps you create a professional CV section by section. Enter your personal information, professional summary, work experience, education, skills, languages and references, then choose from 25 professional templates. You can preview the result, customize text size, colors and alignment, and download the completed CV as a PDF. Your draft is saved locally in your browser so you can continue editing it later.",

    steps: [
      "Enter your personal information, including your name, job title, phone, email and location.",
      "Add a short professional summary and enter your work experience and education.",
      "Add your skills, languages and references if they are relevant to your CV.",
      "Choose one of the 25 professional templates and compare the different layouts.",
      "Use Preview CV to check the design and use the customization options if you want to adjust the appearance.",
      "Download the completed CV as a PDF when you are satisfied with the result.",
    ],

    faqs: [
      {
        q: "How many CV templates are available?",
        a:
          "The CV Maker currently provides 25 professional templates with different layouts and visual styles, including classic, executive, corporate, modern, sidebar, ATS-friendly, academic, student, creative and premium designs.",
      },
      {
        q: "Can I preview my CV before downloading it?",
        a:
          "Yes. Use the Preview CV button to see your information in the selected template before creating the PDF.",
      },
      {
        q: "Can I customize the CV design?",
        a:
          "Yes. The customization panel lets you change text alignment, name and heading sizes, body text size, text color, heading color, page color and manual position settings.",
      },
      {
        q: "Is my CV information sent to a server?",
        a:
          "The CV draft is stored in your browser's local storage and the PDF is generated on your device. The CV Maker does not require an account.",
      },
      {
        q: "Will my CV draft be available later?",
        a:
          "Your draft can remain available in the same browser because it is saved in local storage. Clearing the site's browser data can remove the saved draft.",
      },
      {
        q: "Which CV template should I choose?",
        a:
          "Choose a design based on the type of application. ATS-friendly and clean layouts are useful for many online applications, formal and classic designs suit traditional applications, academic layouts work well for education or research, and creative or designer styles can suit portfolios and creative roles.",
      },
      {
        q: "Can I create a CV without work experience?",
        a:
          "Yes. Students and fresh graduates can leave work experience empty and focus on education, skills, projects, languages, achievements and a strong professional summary.",
      },
      {
        q: "Can I edit my CV after downloading it?",
        a:
          "Yes. Return to the CV Maker, edit the information or design settings, preview the changes and download a new PDF.",
      },
    ],
  },

  qrScanner: {
    heading:
      "Online QR code scanner — camera or image upload",

    features: [
      {
        title: "Live camera scanning",
        body:
          "The rear camera is used where available and frames are decoded continuously until a code is found.",
      },
      {
        title: "Image upload fallback",
        body:
          "No camera or a code already saved as a screenshot? Upload the picture and it is decoded the same way.",
      },
      {
        title: "Copy and open",
        body:
          "Decoded text can be copied in one tap, and web addresses get an explicit open-link button.",
      },
      {
        title: "Works on text payloads",
        body:
          "Wi-Fi details, contact cards, payment strings and plain text are shown as decoded from the QR code.",
      },
    ],

    useCases: [
      "Reading a QR code printed on a poster, bill or restaurant menu.",
      "Decoding a code from a screenshot someone sent you.",
      "Checking where a code actually points before opening it on your phone.",
      "Copying a Wi-Fi password or reference number encoded in a code.",
    ],

    privacy:
      "Camera frames are analysed by the open-source jsQR library inside the page and are not recorded, stored or uploaded by the scanner. Camera access is requested only when you press start and stops when scanning is stopped or the page is left.",

    cta:
      "Press start camera above, or upload a QR image, and read the result immediately.",

    intro:
      "The QR Scanner reads QR codes using your device camera or from an image you already have, such as a screenshot or a photo of a poster. When a code is detected, the decoded text is shown so you can copy it, and if it is a web address you can open it in a new tab.",

    steps: [
      "Press \"Start camera\" and allow camera access, or choose \"Upload QR\" to use a saved image.",
      "Hold the code inside the frame until it is detected.",
      "Read the decoded text shown in the result panel.",
      "Copy the text, or open it directly if it is a link.",
    ],

    faqs: [
      {
        q: "The camera does not start — what should I do?",
        a:
          "Camera access needs your permission and a secure HTTPS connection. Check the browser's site permissions, or use the upload option with a photo of the code instead.",
      },
      {
        q: "Is my camera video recorded?",
        a:
          "No. Frames are analysed in the browser to look for a code and are not saved or uploaded by the scanner.",
      },
      {
        q: "Why is my code not being recognised?",
        a:
          "Blurry, dark, angled or partly covered codes are hard to read. Improve the lighting, hold the phone steady, and make sure the whole code is visible.",
      },
      {
        q: "Can it scan barcodes too?",
        a:
          "This tool is built for QR codes. Ordinary product barcodes are a different format and are not supported.",
      },
      {
        q: "Should I trust links from a QR code?",
        a:
          "Always check the address before opening it. QR codes can point anywhere, including fake payment or login pages.",
      },
    ],
  },
};
