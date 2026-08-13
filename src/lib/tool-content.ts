export type Faq = { q: string; a: string };
export type ToolInfo = { intro: string; steps: string[]; faqs: Faq[] };

export const toolContent: Record<
  "imageToPdf" | "pdfTools" | "photoResize" | "cvMaker" | "qrScanner",
  ToolInfo
> = {
  imageToPdf: {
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
        q: "Are my images uploaded to a server?",
        a: "No. The conversion runs in your browser with an open-source PDF library, so the pictures stay on your device.",
      },
      {
        q: "How many images can I combine?",
        a: "There is no fixed limit, but very large batches of high-resolution photos use a lot of memory. If a phone struggles, turn compression on or split the job into two PDFs.",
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
