import { d as createAstro, c as createComponent, m as maybeRenderHead, a as addAttribute, b as renderTemplate, A as AstroError, U as UnknownContentCollectionError, R as RenderUndefinedEntryError, u as unescapeHTML, g as renderUniqueStylesheet, h as renderScriptElement, i as createHeadAndContent, e as renderComponent, E as ExpectedImage, L as LocalImageUsedWrongly, M as MissingImageDimension, j as UnsupportedImageFormat, I as IncompatibleDescriptorOptions, k as UnsupportedImageConversion, t as toStyleString, N as NoImageMetadata, F as FailedToFetchRemoteImageDimensions, l as RemoteImageNotAllowed, n as ExpectedImageOptions, o as ExpectedNotESMImage, p as InvalidImageService, q as ImageMissingAlt, s as spreadAttributes, v as ExperimentalFontsNotEnabled, w as FontFamilyNotFound, f as defineScriptVars, x as renderScript, y as Fragment, z as renderSlot, r as renderHead } from './astro/server.aVPAGIfy.js';
import 'piccolore';
import 'clsx';
import { w as withBase, a as absoluteUrl } from './urls.BL2V1Rhv.js';
import { escape } from 'html-escaper';
import { Traverse } from 'neotraverse/modern';
import pLimit from 'p-limit';
import { z } from 'zod';
import { removeBase, isRemotePath, prependForwardSlash, joinPaths } from '@astrojs/internal-helpers/path';
import * as devalue from 'devalue';
import { isRemoteAllowed } from '@astrojs/internal-helpers/remote';
import * as mime from 'mrmime';

const site$5 = {"title":"SLIT<span class=\"text-purple-500\">.IO</span> - Fast & Secure Online Tools","plainTitle":"SLIT.IO - Fast & Secure Online Tools","description":"Your collection of utilities that run directly in your browser. Fast, secure, and private.","lang":"en-US","allTools":"All Tools"};
const home$5 = {"searchPlaceholder":"Search for tools (e.g., PDF, image, converter)...","noResults":"Oops! No tools found matching your search."};
const nav$5 = {"feedback":"Feedback","support":"Support the Project","about":"About","privacy":"Privacy","blog":"Blog","openMenu":"Open menu"};
const categories$5 = {"images":"Images","files":"Files","text":"Text","converters":"Converters","media":"Media","generators":"Generators"};
const donation$5 = {"title":"Support with Pix","description":"Scan the QR Code below with your bank app. Fast, easy, and fee-free! (Available in Brazil)","orKey":"Or use the random key:","international":"International Support","crypto":"Cryptocurrencies","copy":"Copy","copied":"Copied!","pixKeyLabel":"Pix Key","qrCodeAlt":"Pix QR Code","methods":{"paypal":"PayPal","stripe":"Card (Stripe)","kofi":"Buy Me a Coffee / Ko-fi","btc":"Bitcoin (BTC)","eth":"Ethereum (ETH)","usdt":"USDT (TRC20)"},"descriptions":{"paypal":"Fast and secure. Accepts balance and cards.","stripe":"Donate with credit/debit card.","kofi":"Buy a coffee for the developer.","crypto":"Total privacy and no intermediaries."}};
const privacyReport$5 = {"title":"Verified Privacy","badge":"100% Local","description":"No data leaves your browser. Processing occurs entirely on your device using Web Crypto API, WebAssembly, and other cutting-edge modern technologies."};
const howItWorks$5 = {"title":"How it works?","background-remover":"Uses the 'RMBG' AI model running locally in your browser via the ONNX Runtime Web library. Image processing happens on your CPU/GPU without sending anything to external servers.","file-decompressor":"Uses JSZip and js-untar libraries to read the binary structure of compressed files directly in the browser's memory, allowing individual file extraction.","media-compressor":"Employs FFmpeg compiled for WebAssembly (WASM). This brings the power of the world's most used video processing tool inside your browser.","file-encryptor":"Uses the browser's native Web Crypto API with the 256-bit AES-GCM algorithm. The password is derived using PBKDF2 with 100,000 iterations of SHA-256.","hash-generator":"Makes use of the 'subtle.digest' function of the Web Crypto API to calculate the SHA-256 hash of texts or files instantly and securely.","file-compressor":"Uses the JSZip library to create a new compressed file in memory, packaging the selected files with the maximum level of DEFLATE compression.","word-counter":"Applies regular expressions and JavaScript string processing logic to analyze the text and calculate detailed statistics in real-time.","file-converter":"Combines Canvas API for images and PDF.js for documents, allowing conversion of visual formats without depending on cloud processing.","image-resizer":"Uses the browser's Canvas API to redraw the image at the specified new dimensions, applying interpolation algorithms to maintain quality.","json-formatter":"Uses native JSON.parse and JSON.stringify methods with custom indentation to validate and organize JSON data structures instantly.","qr-generator":"Employs dot matrix generation algorithms to convert strings into visual QR Code patterns, rendering the result on a canvas for download.","exif-extractor":"Uses the exifr library to read image binary buffers and extract hidden metadata like GPS coordinates, camera model, and exposure settings."};
const howToUse$5 = {"background-remover":["Click 'Select Image' or drag and drop a photo","Wait a few seconds while the AI processes your image","Download the result with transparent background"],"file-decompressor":["Click 'Select Archive' or drag and drop a .zip or .tar file","Browse the contents of the archive","Download individual files or extract them all"],"media-compressor":["Select an image or video file","Adjust the quality slider if needed","Click 'Compress' and download the optimized file"],"file-encryptor":["Select a file and enter a strong password","Choose between encryption and decryption mode","Download the encrypted/decrypted file securely"],"hash-generator":["Enter text or select a file to hash","The SHA-256 hash is generated instantly","Copy the hash or compare it with another value"],"file-compressor":["Select one or more files to compress","Choose between ZIP and TAR format","Download the compressed archive"],"word-counter":["Paste or type your text in the input area","View real-time statistics (words, characters, sentences)","Copy results or clear to start over"],"file-converter":["Select a file to convert","Choose the output format","Download the converted file"],"image-resizer":["Select an image to resize","Enter the desired width and height","Download the resized image"],"json-formatter":["Paste your JSON data into the editor","Click 'Format' to prettify or 'Minify' to compress","Copy the result to your clipboard"],"qr-generator":["Enter a URL, text, or Wi-Fi credentials","The QR code is generated instantly","Download the QR code as a PNG image"],"exif-extractor":["Select a photo (JPEG, HEIC, etc.)","View GPS coordinates, camera settings, and more","Optionally view location on Google Maps"],"password-generator":["Set your desired password length","Choose which character types to include","Click 'Generate' and copy your secure password"],"base64-tool":["Enter your text or paste Base64 string","Choose between Encode or Decode mode","Copy the result to your clipboard"],"uuid-generator":["Set the quantity of UUIDs to generate","Choose uppercase or lowercase option","Click 'Generate' and copy individual or all UUIDs"],"timestamp-converter":["See the live current Unix timestamp","Enter a timestamp to convert to date","Or pick a date to get its Unix timestamp"],"lorem-generator":["Set the number of words to generate","Toggle 'Start with Lorem ipsum' option","Click 'Generate' and copy the placeholder text"],"case-converter":["Paste or type your text in the input area","Select the desired case style from the options","Copy the converted result"],"color-picker":["Use the color picker to select a color","View HEX, RGB, and HSL values instantly","Copy any format with one click"],"markdown-preview":["Write your Markdown on the left side","See the live rendered preview on the right","Supports headings, bold, italic, code, and links"]};
const faq$5 = {"q1":"Is SLIT.IO safe to use?","a1":"Yes, it's 100% safe. All files and data are processed locally in your browser. Nothing is sent to our servers.","q2":"Do I need to pay to use it?","a2":"No, all tools are free and ad-free. The project is maintained by community donations.","q3":"Does it work offline?","a3":"Yes! Thanks to PWA technology, after the first access, most tools work even without an internet connection."};
const tools$6 = /* #__PURE__ */ JSON.parse("{\"background-remover\":{\"title\":\"Free Online Image Background Remover - 100% Automatic\",\"description\":\"Remove background from photos instantly with AI. High quality, free, and no registration required. Processing is done 100% in your browser.\",\"icon\":\"🖼️\",\"features\":[\"Local AI processing (ONNX Runtime)\",\"Maintains original image resolution\",\"Total privacy: photos don't leave your PC\",\"Export in transparent PNG\"],\"faq\":[{\"q\":\"Is the Background Remover free?\",\"a\":\"Yes, SLIT.IO offers completely free and unlimited background removal, with no hidden fees or watermarks.\"},{\"q\":\"Are my photos sent to any server?\",\"a\":\"No. Unlike other sites, our AI runs directly in your browser. Your images never leave your device.\"},{\"q\":\"Is there an image size limit?\",\"a\":\"We don't impose strict limits, but performance depends on your hardware since processing is local.\"}]},\"file-decompressor\":{\"title\":\"Free Online ZIP and TAR File Extractor\",\"description\":\"Extract ZIP and TAR files directly in your browser securely. Unzip files online without software installation, ensuring 100% privacy.\",\"icon\":\"📦\",\"features\":[\"Support for .zip and .tar formats\",\"Individual file extraction\",\"100% local processing (no upload)\",\"Preview of package content\"],\"faq\":[{\"q\":\"Can I extract large files?\",\"a\":\"Yes, as long as your browser has available memory. SLIT.IO processes everything locally, so there are no upload limits.\"},{\"q\":\"Does the site support password-protected files?\",\"a\":\"Currently we support standard ZIP and TAR extraction. Password support is on our roadmap.\"}]},\"media-compressor\":{\"title\":\"Online Video and Image Compressor - No Quality Loss\",\"description\":\"Reduce the size of MP4 videos and PNG/JPG/WEBP images while maintaining high quality. Free online media compressor focused on privacy.\",\"icon\":\"🗜️\",\"features\":[\"Video compression via FFmpeg WASM\",\"Custom quality adjustment\",\"Total privacy: local media processing\",\"Support for MP4, WebM, PNG, JPG, and WEBP\"],\"faq\":[{\"q\":\"Does video quality drop significantly?\",\"a\":\"You have full control over the quality level. Our tool seeks the best balance between size and clarity.\"},{\"q\":\"How long does compression take?\",\"a\":\"It depends on your device's processing power, as we use local hardware to ensure your privacy.\"}]},\"file-encryptor\":{\"title\":\"Secure AES-256 File Encryption Online\",\"description\":\"Protect your files with AES-256 bit encryption directly in the browser. Encrypt and decrypt files locally with a password safely.\",\"icon\":\"🔒\",\"features\":[\"256-bit AES-GCM algorithm\",\"Secure key derivation (PBKDF2)\",\"Local processing via Web Crypto API\",\"Works fully offline after loading\"],\"faq\":[{\"q\":\"Does SLIT.IO store my password?\",\"a\":\"Never. Your password and files never leave your computer. If you forget your password, we cannot recover your data.\"},{\"q\":\"Is it safe for sensitive files?\",\"a\":\"Yes, because you don't 'send' anything. Encryption happens in your browser. It's like using local software, but without installing anything.\"}]},\"hash-generator\":{\"title\":\"Secure Online SHA-256 Hash Generator\",\"description\":\"Generate SHA-256 hashes for any text or file. Verify file integrity online for free with 100% local processing.\",\"icon\":\"🔢\",\"features\":[\"Instant hashes for text and files\",\"Integrated hash comparison\",\"Total privacy via Web Crypto API\",\"Clean and easy-to-use interface\"],\"faq\":[{\"q\":\"What is a SHA-256 hash?\",\"a\":\"It is a unique digital signature for your data. If a single bit changes in the file, the hash will be completely different.\"},{\"q\":\"Can I generate hashes for large files?\",\"a\":\"Yes, our tool processes files in blocks locally, allowing you to verify files of several GB safely.\"}]},\"file-compressor\":{\"title\":\"Free Online ZIP File Compressor\",\"description\":\"Create ZIP files from multiple files easily and securely. Compress files online without sending your data to the cloud.\",\"icon\":\"📁\",\"features\":[\"Real-time ZIP package creation\",\"High-efficiency DEFLATE compression\",\"No limits on the number of files\",\"Total privacy: local file processing\"],\"faq\":[{\"q\":\"Is there a file limit for ZIP?\",\"a\":\"We do not impose limits. The only limit is your device's memory and processing capacity.\"}]},\"word-counter\":{\"title\":\"Free Online Word and Character Counter\",\"description\":\"Count words, characters, sentences, and paragraphs in real-time. Analyze reading and speaking time for your text for free.\",\"icon\":\"📝\",\"features\":[\"Real-time counting\",\"Reading and speaking time estimation\",\"Detailed paragraph statistics\",\"Instant local processing\"],\"faq\":[{\"q\":\"Is my text saved?\",\"a\":\"No. All text processing occurs in your browser's memory and is discarded as soon as you close the page.\"}]},\"file-converter\":{\"title\":\"Free Online File Converter - Image, PDF, and JSON\",\"description\":\"Convert images, PDFs, JSON, and CSV directly in your browser. Secure, fast file converter with no cloud upload required.\",\"icon\":\"🔄\",\"features\":[\"Convert between image formats (PNG, JPG, WEBP)\",\"Extract PDF pages to images\",\"JSON to CSV converter and vice versa\",\"Local processing via Canvas and PDF.js\"],\"faq\":[{\"q\":\"Can I convert PDF to Word?\",\"a\":\"Currently, we focus on visual and data conversions. More formats coming soon!\"}]},\"image-resizer\":{\"title\":\"Free Online Image Resizer\",\"description\":\"Change the dimensions of your images without losing quality. Resize photos online safely and quickly with local processing.\",\"icon\":\"📏\",\"features\":[\"Resize by width and height\",\"Maintain original aspect ratio\",\"Processing via Canvas API\",\"Guaranteed privacy: photos don't leave your PC\"],\"faq\":[{\"q\":\"Does the image lose quality when resizing?\",\"a\":\"We use browser interpolation algorithms to ensure the image remains sharp at new dimensions.\"}]},\"json-formatter\":{\"title\":\"Online JSON Formatter and Validator\",\"description\":\"Validate and format your JSON code instantly. Free online tool for developers focused on speed and privacy.\",\"icon\":\"{}\",\"features\":[\"Instant Prettify\",\"JSON Minification\",\"Real-time syntax validation\",\"Secure local processing\"],\"faq\":[{\"q\":\"Is it safe to paste production data here?\",\"a\":\"Yes. Unlike other formaters, SLIT.IO doesn't send your data to a server. Processing is 100% on your computer.\"}]},\"qr-generator\":{\"title\":\"Free and Custom Online QR Code Generator\",\"description\":\"Create QR codes for links, text, or Wi-Fi. Generate your QR code instantly with total privacy and no tracking.\",\"icon\":\"📱\",\"features\":[\"Instant QR Code generation\",\"High-resolution PNG download\",\"No expiration: your codes last forever\",\"Total privacy: no data tracking\"],\"faq\":[{\"q\":\"Do the QR codes expire?\",\"a\":\"No. The generated codes are static and will work forever, with no fees or redirects.\"}]},\"exif-extractor\":{\"title\":\"Online EXIF Metadata Reader - View Photo GPS\",\"description\":\"Extract hidden info from your photos like GPS coordinates, camera model, and date. View EXIF metadata with total privacy.\",\"icon\":\"ℹ️\",\"features\":[\"View GPS coordinates on maps\",\"Technical camera data (ISO, Focus, etc.)\",\"Total privacy: local metadata reading\",\"Support for JPEG, HEIC, and more\"],\"faq\":[{\"q\":\"How to remove metadata?\",\"a\":\"By using our Media Compressor, sensitive metadata is automatically removed for your protection.\"}]},\"password-generator\":{\"title\":\"Free Online Password Generator - Strong & Secure\",\"description\":\"Generate strong, random passwords instantly. Control length, uppercase, lowercase, numbers, and symbols. All generated in your browser.\",\"icon\":\"🔑\",\"features\":[\"Cryptographically secure random generation\",\"Customizable length (8-64 characters)\",\"Include/exclude uppercase, numbers, symbols\",\"Instant strength indicator\"],\"faq\":[{\"q\":\"Are generated passwords secure?\",\"a\":\"Yes. Passwords are generated using crypto.getRandomValues(), which uses the operating system's cryptographic random source.\"}]},\"base64-tool\":{\"title\":\"Free Online Base64 Encoder & Decoder\",\"description\":\"Encode text to Base64 or decode Base64 to text instantly. Supports full Unicode including emoji. All processing runs locally in your browser.\",\"icon\":\"🔐\",\"features\":[\"Encode and decode Base64\",\"Full Unicode support including emoji\",\"Instant conversion\",\"100% client-side processing\"],\"faq\":[{\"q\":\"What is Base64?\",\"a\":\"Base64 is a encoding scheme that represents binary data as ASCII text, commonly used for embedding data in URLs and emails.\"}]},\"uuid-generator\":{\"title\":\"Free Online UUID v4 Generator\",\"description\":\"Generate UUID v4 (random) instantly. Choose uppercase or lowercase, generate multiple UUIDs at once. All processing is local and private.\",\"icon\":\"🆔\",\"features\":[\"Generate UUID v4 (cryptographically random)\",\"Uppercase/lowercase option\",\"Generate up to 100 UUIDs at once\",\"One-click copy to clipboard\"],\"faq\":[{\"q\":\"What is a UUID?\",\"a\":\"A UUID (Universally Unique Identifier) is a 128-bit identifier used to uniquely identify information in computer systems.\"}]},\"timestamp-converter\":{\"title\":\"Free Online Unix Timestamp Converter\",\"description\":\"Convert between Unix timestamps and human-readable dates instantly. Live current timestamp. All processing is local.\",\"icon\":\"⏱️\",\"features\":[\"Live current Unix timestamp\",\"Timestamp to date conversion\",\"Date to timestamp conversion\",\"Instant results, no upload\"],\"faq\":[{\"q\":\"What is a Unix timestamp?\",\"a\":\"A Unix timestamp is the number of seconds that have elapsed since January 1, 1970 (UTC), also known as the Unix epoch.\"}]},\"lorem-generator\":{\"title\":\"Free Online Lorem Ipsum Generator\",\"description\":\"Generate placeholder text instantly. Choose the number of words. Perfect for design mockups and testing layouts.\",\"icon\":\"📄\",\"features\":[\"Custom word count (10-5000)\",\"Option to start with 'Lorem ipsum'\",\"Instant generation\",\"One-click copy\"],\"faq\":[{\"q\":\"What is Lorem Ipsum?\",\"a\":\"Lorem Ipsum is placeholder text commonly used in the design and printing industry to demonstrate the visual form of a document.\"}]},\"case-converter\":{\"title\":\"Free Online Text Case Converter\",\"description\":\"Convert text to UPPERCASE, lowercase, camelCase, snake_case, kebab-case, PascalCase, and more. Instant conversion in your browser.\",\"icon\":\"🔤\",\"features\":[\"8 case styles: lower, upper, title, sentence, camel, snake, kebab, pascal\",\"Instant conversion\",\"One-click copy\",\"Works with any text\"],\"faq\":[{\"q\":\"What is camelCase?\",\"a\":\"camelCase is a naming convention where each word begins with a capital letter except the first word, like 'myVariableName'.\"}]},\"color-picker\":{\"title\":\"Free Online Color Picker - HEX, RGB, HSL\",\"description\":\"Pick any color and instantly see its HEX, RGB, and HSL values. Visual color preview. All processing runs locally in your browser.\",\"icon\":\"🎨\",\"features\":[\"Native color picker\",\"HEX, RGB, HSL conversion\",\"Live color preview\",\"Copy values with one click\"],\"faq\":[{\"q\":\"What is HEX color?\",\"a\":\"HEX color is a 6-digit hexadecimal number representing RGB values, like #6b21a8 for purple.\"}]},\"markdown-preview\":{\"title\":\"Free Online Markdown Preview Editor\",\"description\":\"Write Markdown on the left, see the rendered preview on the right. Supports headings, bold, italic, code, links, and lists. All in your browser.\",\"icon\":\"📑\",\"features\":[\"Real-time preview\",\"Supports headings, bold, italic, code\",\"Links and lists support\",\"Side-by-side editor and preview\"],\"faq\":[{\"q\":\"What is Markdown?\",\"a\":\"Markdown is a lightweight markup language used to format plain text, commonly used for documentation, READMEs, and forums.\"}]},\"jwt-decoder\":{\"title\":\"JWT Decoder\",\"description\":\"Decode and inspect JSON Web Tokens (JWT) instantly in your browser. View header, payload, and signature.\",\"icon\":\"🔑\",\"features\":[\"Decodes JWT tokens instantly\",\"Shows header, payload, and signature\",\"Auto-formats dates (exp, iat, nbf)\",\"100% client-side\"],\"faq\":[{\"q\":\"What is a JWT?\",\"a\":\"JSON Web Token is a compact, URL-safe means of representing claims between two parties.\"},{\"q\":\"Is my token data sent to any server?\",\"a\":\"No. Everything is decoded locally in your browser.\"}]},\"regex-tester\":{\"title\":\"Regex Tester\",\"description\":\"Test regular expressions instantly with live matching and highlighting.\",\"icon\":\"🔍\",\"features\":[\"Live matching with highlighting\",\"Supports g, i, m, s flags\",\"Shows match groups and indices\",\"Error display for invalid patterns\"],\"faq\":[{\"q\":\"What regex syntax is supported?\",\"a\":\"Full JavaScript regex syntax including capture groups, lookaheads, and quantifiers.\"},{\"q\":\"Are matches highlighted?\",\"a\":\"Yes, all matches are highlighted in yellow in the test string.\"}]},\"text-diff\":{\"title\":\"Text Diff Comparator\",\"description\":\"Compare two texts side by side with color-coded differences.\",\"icon\":\"📊\",\"features\":[\"Side-by-side comparison\",\"Color-coded additions and deletions\",\"JSON auto-format option\",\"Swap panels with one click\"],\"faq\":[{\"q\":\"How does the diff algorithm work?\",\"a\":\"It uses a Longest Common Subsequence (LCS) algorithm to find the minimum edit distance.\"},{\"q\":\"Can I compare JSON files?\",\"a\":\"Yes, use the Format button to auto-format JSON before comparing.\"}]}}");
const blog$5 = {"title":"Blog","description":"Articles about privacy, client-side processing, and web development tools.","backToList":"Back to all articles","readMore":"Read more","minRead":"min read","minutesShort":"min"};
const footer$5 = {"rights":"All rights reserved.","navigation":"Navigation","community":"Community","supportTitle":"Support us","supportText":"Liked SLIT.IO? Consider supporting the project!","tools":"Tools","feedback":"Feedback","about":"About","privacy":"Privacy"};
const theme$5 = {"toggle":"Toggle theme"};
const search$5 = {"clear":"Clear search","noResultsFeedback":"Can't find a tool? Suggest one!","suggestTool":"Suggest a tool"};
const recentTools$5 = {"title":"Recently Used"};
const feedbackPage$5 = {"title":"Leave your Feedback","description":"Your opinion is very important to us! Use the form below to suggest new tools, report problems, or simply tell us your favorite tool.","thanks":"We appreciate your time and contribution!","sendAnother":"Send another"};
const supportPage$5 = {"title":"Support SLIT.IO","description":"SLIT.IO is an independent project, maintained with the goal of providing useful, free, and privacy-respecting tools. If you find this site useful, please consider making a small contribution. Your help is essential to cover maintenance costs and for the development of new features!"};
const toolPage$5 = {"faq":"Frequently Asked Questions","related":"Related Tools","howToUse":"How to Use","whyChoose":"Why Choose SLIT.IO","step1":"Step 1","step2":"Step 2","step3":"Step 3","whyLocal":"100% Local Processing","whyLocalDesc":"Your files never leave your browser. Everything is processed locally using JavaScript and WebAssembly.","whyFree":"Completely Free","whyFreeDesc":"No hidden fees, no watermarks, no registration required. All tools are 100% free.","whyPrivacy":"Privacy First","whyPrivacyDesc":"No data collection, no tracking cookies, no server-side processing. Your privacy is guaranteed.","supportCta":"Liked this tool? Consider supporting the project to keep it free and ad-free.","supportButton":"Support the Project"};
const components$5 = /* #__PURE__ */ JSON.parse("{\"jsonFormatter\":{\"placeholder\":\"Paste your JSON here...\",\"format\":\"Format JSON\",\"minify\":\"Minify JSON\",\"validate\":\"Validate JSON\",\"invalid\":\"Invalid JSON!\",\"valid\":\"Valid JSON!\",\"clear\":\"Clear\",\"copy\":\"Copy\",\"copied\":\"Copied!\"},\"qrGenerator\":{\"placeholder\":\"Enter URL or text for QR Code...\",\"download\":\"Download QR Code\",\"error\":\"Error generating QR Code\",\"preview\":\"QR Code Preview\"},\"exifExtractor\":{\"selectImage\":\"Select Photo\",\"noExif\":\"No EXIF metadata found in this image.\",\"basicInfo\":\"Basic Information\",\"cameraSettings\":\"Camera Settings\",\"location\":\"Location\",\"make\":\"Make\",\"model\":\"Model\",\"software\":\"Software\",\"dateTime\":\"Date/Time\",\"exposure\":\"Exposure\",\"aperture\":\"Aperture\",\"iso\":\"ISO\",\"focalLength\":\"Focal Length\",\"gps\":\"GPS Coordinates\",\"readingMetadata\":\"Reading metadata...\",\"viewOnMaps\":\"View on Google Maps\",\"noGps\":\"No GPS coordinates found\",\"altPreview\":\"Photo preview\",\"errorParsing\":\"Error parsing EXIF data\",\"showAllTags\":\"Show all raw tags\",\"hideAllTags\":\"Hide raw tags\"},\"loading\":{\"message\":\"Loading tool...\",\"error\":\"Error: Tool with ID \\\"{id}\\\" could not be found or is not implemented.\",\"fallbackError\":\"Something went wrong while loading this tool. Please try reloading the page.\",\"genericPhrases\":[\"Wait a moment, magic is happening...\",\"Processing your files...\",\"Almost there! Grabbing a coffee while we process...\",\"Working hard to make everything perfect.\",\"Just a moment...\",\"We're doing our best!\",\"Counting pixels... there are many!\",\"Compressing, encrypting, converting... phew!\",\"Your files are in good hands.\"]},\"fileCompressor\":{\"selectFiles\":\"Select Files\",\"filesSelected\":\"file(s) selected\",\"compressButton\":\"Compress\",\"compressing\":\"Compressing files...\",\"selectedFilesTitle\":\"Selected Files:\",\"compressedFileReadyTitle\":\"Compressed File Ready!\",\"download\":\"Download\",\"downloadNameZip\":\"files.zip\",\"downloadNameTar\":\"files.tar\",\"errorNoFiles\":\"Please select at least one file to compress.\",\"dragAndDrop\":\"Drag and drop files here\",\"clear\":\"Clear\",\"outputFormat\":\"Output Format\",\"errorCompressing\":\"An error occurred while compressing the files:\"},\"mediaCompressor\":{\"selectImage\":\"Select Image or Video\",\"quality\":\"Quality\",\"compressButton\":\"Compress Image\",\"compressVideoButton\":\"Compress Video\",\"processing\":\"Compressing media...\",\"original\":\"Original\",\"compressed\":\"Compressed\",\"reduction\":\"reduction\",\"waiting\":\"Waiting for compression...\",\"errorInvalidFile\":\"Please select a valid image (JPEG, PNG, WEBP) or video (MP4, WebM, OGG) file.\",\"errorCanvas\":\"Could not get canvas context.\",\"dragAndDrop\":\"Drag and drop an image or video here\",\"selectAnother\":\"Select another file\",\"downloadPrefix\":\"compressed\",\"download\":\"Download\",\"errorWorker\":\"Error loading the media processor. Please try again.\",\"errorLoadFFmpeg\":\"Error loading video processor. Please try again.\",\"errorCompressVideo\":\"Error compressing video. Please try again.\",\"estimated\":\"Estimated\"},\"fileConverter\":{\"selectFile\":\"Select File\",\"convertTo\":\"Convert to:\",\"convert\":\"Convert\",\"converting\":\"Converting file...\",\"download\":\"Download\",\"original\":\"Original\",\"converted\":\"Converted\",\"waiting\":\"Waiting for conversion...\",\"errorInvalidFile\":\"Please select a valid file (image, PDF, JSON, CSV).\",\"errorCanvas\":\"Could not get canvas context.\",\"errorConversionFailed\":\"Conversion failed. Please try again.\",\"errorConversion\":\"Error during conversion:\",\"errorInvalidJson\":\"Invalid or empty JSON. Ensure it's an array of objects.\",\"errorParsingJson\":\"Error parsing JSON. Check syntax.\",\"errorInvalidCsv\":\"Invalid or empty CSV. Ensure it has headers and data.\",\"errorParsingCsv\":\"Error parsing CSV. Check syntax.\",\"noPreview\":\"No preview\"},\"fileEncryptor\":{\"encrypt\":\"Encrypt File\",\"decrypt\":\"Decrypt File\",\"passwordPlaceholder\":\"Enter your secret password\",\"processing\":\"Processing...\",\"encryptButton\":\"Encrypt File\",\"decryptButton\":\"Decrypt File\",\"result\":\"Result:\",\"errorFillFile\":\"Please select a file and enter the password.\",\"errorFillEncryptedFile\":\"Please select an encrypted file and enter the password.\",\"errorDecrypt\":\"Error decrypting. Check the password or the encrypted file.\",\"errorEncrypt\":\"Error encrypting. Please try again.\",\"errorCryptoNotAvailable\":\"Cryptography features are not available in this browser or context. Please ensure you are using a modern browser over HTTPS.\",\"dragAndDrop\":\"Drag and drop a file here\",\"selectFile\":\"Select File\",\"download\":\"Download\",\"passwordStrength\":\"Password Strength\",\"strengthWeak\":\"Weak\",\"strengthMedium\":\"Medium\",\"strengthStrong\":\"Strong\",\"strengthVeryStrong\":\"Very Strong\"},\"passwordGenerator\":{\"placeholder\":\"Click 'Generate' to create a password\",\"generate\":\"Generate Password\",\"length\":\"Length\",\"uppercase\":\"Uppercase (A-Z)\",\"lowercase\":\"Lowercase (a-z)\",\"numbers\":\"Numbers (0-9)\",\"symbols\":\"Symbols (!@#$...)\",\"copied\":\"Copied!\",\"outputLabel\":\"Generated password\",\"noCharset\":\"Select at least one character type\",\"strength\":{\"weak\":\"Weak\",\"medium\":\"Medium\",\"strong\":\"Strong\"}},\"base64\":{\"encode\":\"Encode\",\"decode\":\"Decode\",\"inputLabel\":\"Input text\",\"inputPlaceholder\":\"Enter text to encode...\",\"inputPlaceholderDecode\":\"Enter Base64 string to decode...\",\"encodeButton\":\"Encode to Base64\",\"decodeButton\":\"Decode from Base64\",\"result\":\"Result\",\"copy\":\"Copy\",\"copied\":\"Copied!\",\"error\":\"Invalid input. Please check your text.\"},\"uuid\":{\"count\":\"Quantity\",\"uppercase\":\"Uppercase\",\"generate\":\"Generate\",\"copyAll\":\"Copy All\",\"copied\":\"Copied!\",\"copiedAll\":\"All UUIDs copied!\"},\"timestamp\":{\"current\":\"Current Unix Timestamp\",\"tsToDate\":\"Timestamp → Date\",\"tsPlaceholder\":\"Enter Unix timestamp...\",\"dateToTs\":\"Date → Timestamp\",\"invalidTimestamp\":\"Invalid timestamp\",\"invalidDate\":\"Invalid date\",\"copied\":\"Copied!\"},\"lorem\":{\"wordCount\":\"Word count\",\"startLorem\":\"Start with 'Lorem ipsum'\",\"generate\":\"Generate\",\"copy\":\"Copy\",\"copied\":\"Copied!\",\"charCount\":\"Characters\"},\"caseConverter\":{\"inputLabel\":\"Input text\",\"placeholder\":\"Enter text to convert...\",\"result\":\"Result\",\"copy\":\"Copy\",\"copied\":\"Copied!\",\"cases\":{\"lowercase\":\"lowercase\",\"uppercase\":\"UPPERCASE\",\"titlecase\":\"Title Case\",\"sentencecase\":\"Sentence case\",\"camelcase\":\"camelCase\",\"snakecase\":\"snake_case\",\"kebabcase\":\"kebab-case\",\"pascalcase\":\"PascalCase\"}},\"colorPicker\":{\"pickerLabel\":\"Color picker\",\"preview\":\"Color Preview\",\"copied\":\"Copied!\"},\"markdown\":{\"input\":\"Markdown\",\"preview\":\"Preview\"},\"hashGenerator\":{\"placeholder\":\"Enter text to generate SHA-256 hash...\",\"generating\":\"Generating...\",\"generateButton\":\"Generate Hash\",\"generatedHash\":\"Generated SHA-256 Hash:\",\"verifyOptional\":\"Verify Hash (Optional):\",\"verifyPlaceholder\":\"Paste a hash to compare...\",\"match\":\"✅ Hashes match!\",\"noMatch\":\"❌ Hashes DO NOT match!\",\"errorGeneratingHash\":\"Error generating hash.\",\"errorCryptoNotAvailable\":\"Cryptography features are not available in this browser or context. Please ensure you are using a modern browser over HTTPS.\",\"clear\":\"Clear\",\"copy\":\"Copy\",\"copied\":\"Copied!\"},\"backgroundRemover\":{\"selectImage\":\"Select Image\",\"processing\":\"Processing...\",\"original\":\"Original\",\"result\":\"Result\",\"waiting\":\"Waiting for image...\",\"resultHere\":\"The result will appear here.\",\"download\":\"Download\",\"errorProcessing\":\"Error: Image processing did not return a valid result.\",\"dragAndDrop\":\"Drag and drop an image here\",\"selectAnother\":\"Select another image\",\"errorInvalidFile\":\"Please select a valid image file.\",\"altResult\":\"Image with background removed\",\"downloadName\":\"no-background\",\"loadingPhrases\":[\"Hold on, the magic is happening...\",\"We're removing the background, pixel by pixel!\",\"Almost there! Grabbing a coffee while we process...\",\"Don't worry, we won't remove your good mood!\",\"Counting the pixels... there are a lot!\",\"Processing your image faster than lightning (almost)!\",\"Preparing the image for your next big project.\",\"Hang on, we're giving your photo a makeover.\",\"Your background is about to disappear!\",\"We're working hard to make your image perfect.\"]},\"wordCounter\":{\"placeholder\":\"Paste your text here...\",\"words\":\"Words\",\"characters\":\"Characters\",\"sentences\":\"Sentences\",\"paragraphs\":\"Paragraphs\",\"readingTime\":\"Reading Time\",\"speakingTime\":\"Speaking Time\",\"minutes\":\"min\",\"seconds\":\"sec\",\"clear\":\"Clear\",\"copy\":\"Copy\",\"copied\":\"Copied!\"},\"fileDecompressor\":{\"readingArchive\":\"Reading archive...\",\"selectArchive\":\"Select Archive\",\"fileContents\":\"File Contents:\",\"fileName\":\"File Name\",\"size\":\"Size\",\"action\":\"Action\",\"folder\":\"Folder\",\"download\":\"Download\",\"errorInvalidArchive\":\"Please select a valid .zip or .tar file.\",\"errorReadingArchive\":\"An error occurred while reading the file. It may be corrupted or not a supported format.\",\"dragAndDrop\":\"Drag and drop a .zip or .tar file here\",\"selectAnother\":\"Select another file\"},\"imageResizer\":{\"selectImage\":\"Select Image\",\"dragAndDrop\":\"Drag and drop an image here\",\"errorInvalidFile\":\"Please select a valid image file.\",\"original\":\"Original\",\"resized\":\"Resized\",\"waiting\":\"Waiting for resize...\",\"width\":\"Width\",\"height\":\"Height\",\"resizeButton\":\"Resize Image\",\"resizing\":\"Resizing image...\",\"download\":\"Download\",\"errorDimensions\":\"Please enter valid width and height.\",\"errorCanvas\":\"Could not get canvas context.\",\"errorLoadingImage\":\"Error loading image.\",\"errorReadingFile\":\"Error reading file.\"},\"feedbackForm\":{\"nameLabel\":\"Name\",\"namePlaceholder\":\"Your name (optional)\",\"emailLabel\":\"Email\",\"emailPlaceholder\":\"Your email (for contact)\",\"messageLabel\":\"Message\",\"messagePlaceholder\":\"Your message...\",\"submitButton\":\"Send Feedback\",\"sending\":\"Sending...\",\"successMessage\":\"Feedback sent successfully! Thank you.\",\"errorMessage\":\"Error sending feedback. Please try again later.\",\"successHeading\":\"Success!\"},\"jwt\":{\"placeholder\":\"Paste your JWT token here...\",\"decodeButton\":\"Decode JWT\",\"paste\":\"Paste from Clipboard\",\"copied\":\"Copied to clipboard\",\"empty\":\"Please enter a JWT token\",\"invalid\":\"Invalid JWT format. Expected 3 parts separated by dots.\",\"decodeError\":\"Failed to decode token. Check the format.\",\"copy\":\"Copy\"},\"regex\":{\"pattern\":\"Regex Pattern\",\"patternPlaceholder\":\"e.g. ^\\\\d{3}-\\\\d{4}$\",\"testString\":\"Test String\",\"testPlaceholder\":\"Enter text to test against the pattern...\",\"result\":\"Match Result\",\"matchDetails\":\"Match Details\",\"invalidPattern\":\"Invalid regular expression pattern\",\"copied\":\"Copied to clipboard\"},\"diff\":{\"left\":\"Original\",\"right\":\"Modified\",\"leftPlaceholder\":\"Paste original text here...\",\"rightPlaceholder\":\"Paste modified text here...\",\"compare\":\"Compare\",\"swap\":\"Swap\",\"clear\":\"Clear\",\"formatJson\":\"Format JSON\",\"formatted\":\"Text formatted as JSON\",\"added\":\"added\",\"removed\":\"removed\",\"unchanged\":\"unchanged\"}}");
const privacyPage$5 = {"title":"Privacy Policy","lastUpdated":"Last updated: July 2026","intro":"SLIT.IO is built on a foundation of privacy. This policy explains how we handle your data — or more precisely, how we don't.","section1Title":"1. No Data Collection","section1":"SLIT.IO does not collect, store, or transmit any personal data. All tools process files and text entirely within your browser using client-side JavaScript and WebAssembly. No data ever leaves your device.","section2Title":"2. No Server-Side Processing","section2":"When you use any tool on SLIT.IO — whether compressing an image, encrypting a file, counting words, or removing a background — the processing happens 100% locally in your web browser. Your files are never uploaded to any server.","section3Title":"3. Analytics","section3":"We use Vercel Web Analytics and Speed Insights, which collect anonymous, aggregated page-view and performance metrics (such as page load time). This data is non-personal and cannot be used to identify individual users. No cookies are set for analytics purposes.","section4Title":"4. Cookies","section4":"SLIT.IO uses only a single local storage entry to remember your theme preference (light/dark mode). No tracking cookies are used.","section5Title":"5. Third-Party Services","section5":"Some tools download processing models (such as ONNX models for background removal) from third-party CDNs. These downloads are anonymous — no personal information is sent. No other third-party services have access to your data.","section6Title":"6. Contact","section6":"If you have questions about this privacy policy, you can reach us through the feedback form."};
const aboutPage$5 = {"title":"About SLIT.IO","description":"SLIT.IO is an open collection of web utilities that run entirely in your browser. Fast, secure, and private.","missionTitle":"Our Mission","mission":"To provide powerful, free, and privacy-respecting web tools that anyone can use without installing software or creating accounts.","howTitle":"How It Works","how":"Every tool uses modern web technologies — JavaScript, WebAssembly, Canvas, and the Web Crypto API — to process your files directly in your browser. Nothing is ever sent to a server.","openSourceTitle":"Open Source","openSource":"SLIT.IO is open source. You can view the code, report issues, or contribute on GitHub.","github":"View on GitHub","feedbackTitle":"Get in Touch","feedback":"Have a suggestion, found a bug, or want to collaborate? We'd love to hear from you."};
const notFound$5 = {"title":"Page Not Found - SLIT.IO","description":"The page you are looking for does not exist.","heading":"404","message":"Page not found.","backHome":"Back to home"};
const supportFab$5 = {"openLabel":"Support the project","title":"Support SLIT.IO","description":"Help keep the project free and ad-free.","kofi":"Buy me a coffee","pix":"Copy PIX key","paypal":"PayPal","viewAll":"See all options","copied":"Copied!"};
const homepage$5 = {"openSource":"Open Source on GitHub","mitLicense":"MIT License","clientSide":"100% Client-Side","whyTitle":"Why SLIT.IO?","ffmpegTitle":"FFmpeg in the Browser","ffmpegDesc":"Video compression powered by FFmpeg compiled to WebAssembly. Process MP4, WebM, and more without uploading anything.","aiTitle":"AI Background Removal","aiDesc":"Remove image backgrounds using ONNX Runtime AI models running entirely in your browser. No server, no upload.","zeroTitle":"Zero Data Collection","zeroDesc":"No accounts, no tracking, no cookies. Everything runs locally using Web Crypto API and modern browser APIs.","techTitle":"Trusted Technology Stack","videoProcessing":"Video processing","aiInference":"AI inference","modernFramework":"Modern framework","feedbackTitle":"Didn't find what you were looking for?","feedbackDesc":"Consider leaving your feedback and request. We'll respond as soon as possible.","feedbackCta":"Leave your feedback"};
const a11y$5 = {"tocTitle":"Table of contents","close":"Close","languageSelector":"Language selector","switchTo":"Switch to"};
const en = {
  site: site$5,
  home: home$5,
  nav: nav$5,
  categories: categories$5,
  donation: donation$5,
  privacyReport: privacyReport$5,
  howItWorks: howItWorks$5,
  howToUse: howToUse$5,
  faq: faq$5,
  tools: tools$6,
  blog: blog$5,
  footer: footer$5,
  theme: theme$5,
  search: search$5,
  recentTools: recentTools$5,
  feedbackPage: feedbackPage$5,
  supportPage: supportPage$5,
  toolPage: toolPage$5,
  components: components$5,
  privacyPage: privacyPage$5,
  aboutPage: aboutPage$5,
  notFound: notFound$5,
  supportFab: supportFab$5,
  homepage: homepage$5,
  a11y: a11y$5,
};

const site$4 = {"title":"SLIT<span class=\"text-purple-500\">.IO</span> - Ferramentas Online Rápidas e Seguras","plainTitle":"SLIT.IO - Ferramentas Online Rápidas e Seguras","description":"Sua coleção de utilitários web que rodam diretamente no seu navegador. Rápido, seguro e privado.","lang":"pt-BR","allTools":"Todas as Ferramentas"};
const home$4 = {"searchPlaceholder":"Busque por ferramentas (ex: PDF, imagem, converter)...","noResults":"Ops! Nenhuma ferramenta encontrada com esse termo."};
const nav$4 = {"feedback":"Feedback","support":"Apoie o Projeto","about":"Sobre","privacy":"Privacidade","blog":"Blog","openMenu":"Abrir menu"};
const categories$4 = {"images":"Imagens","files":"Arquivos","text":"Texto","converters":"Conversores","media":"Mídia","generators":"Geradores"};
const donation$4 = {"title":"Apoie com Pix","description":"Aponte a câmera do seu celular para o QR Code abaixo. Rápido, fácil e sem taxas!","orKey":"Ou use a chave aleatória:","international":"Doações Internacionais","crypto":"Criptomoedas","copy":"Copiar","copied":"Copiado!","pixKeyLabel":"Chave Pix","qrCodeAlt":"QR Code Pix","methods":{"paypal":"PayPal","stripe":"Cartão (Stripe)","kofi":"Buy Me a Coffee / Ko-fi","btc":"Bitcoin (BTC)","eth":"Ethereum (ETH)","usdt":"USDT (TRC20)"},"descriptions":{"paypal":"Rápido e seguro. Aceita saldo e cartões.","stripe":"Doe com cartão de crédito/débito.","kofi":"Pague um café para o desenvolvedor.","crypto":"Privacidade total e sem intermediários."}};
const privacyReport$4 = {"title":"Privacidade Verificada","badge":"100% Local","description":"Nenhum dado sai do seu navegador. O processamento ocorre inteiramente no seu dispositivo usando Web Crypto API, WebAssembly e outras tecnologias modernas de ponta."};
const howItWorks$4 = {"title":"Como funciona?","background-remover":"Utiliza o modelo de IA 'RMBG' rodando localmente no seu navegador através da biblioteca ONNX Runtime Web. O processamento de imagem acontece na sua CPU/GPU sem enviar nada para servidores externos.","file-decompressor":"Usa as bibliotecas JSZip e js-untar para ler a estrutura binária dos arquivos comprimidos diretamente na memória do navegador, permitindo a extração individual de arquivos.","media-compressor":"Emprega o FFmpeg compilado para WebAssembly (WASM). Isso traz o poder da ferramenta de processamento de vídeo mais usada do mundo para dentro do seu navegador.","file-encryptor":"Utiliza a Web Crypto API nativa do navegador com o algoritmo AES-GCM de 256 bits. A senha é derivada usando PBKDF2 com 100.000 iterações de SHA-256.","hash-generator":"Faz uso da função 'subtle.digest' da Web Crypto API para calcular o resumo SHA-256 de textos ou arquivos de forma instantânea e segura.","file-compressor":"Utiliza a biblioteca JSZip para criar um novo arquivo comprimido em memória, empacotando os arquivos selecionados com o nível máximo de compressão DEFLATE.","word-counter":"Aplica expressões regulares e lógica de processamento de strings em JavaScript para analisar o texto e calcular estatísticas detalhadas em tempo real.","file-converter":"Combina Canvas API para imagens e PDF.js para documentos, permitindo converter formatos visuais sem depender de processamento em nuvem.","image-resizer":"Usa a Canvas API do navegador para redesenhar a imagem nas novas dimensões especificadas, aplicando algoritmos de interpolação para manter a qualidade.","json-formatter":"Utiliza os métodos nativos JSON.parse e JSON.stringify com indentação customizada para validar e organizar estruturas de dados JSON instantaneamente.","qr-generator":"Emprega algoritmos de geração de matriz de pontos para converter strings em padrões visuais de QR Code, renderizando o resultado em um canvas para download.","exif-extractor":"Utiliza a biblioteca exifr para ler os buffers binários de imagens e extrair metadados ocultos como coordenadas GPS, modelo da câmera e configurações de exposição."};
const howToUse$4 = {"background-remover":["Clique em 'Selecionar Imagem' ou arraste e solte uma foto","Aguarde alguns segundos enquanto a IA processa sua imagem","Baixe o resultado com fundo transparente"],"file-decompressor":["Clique em 'Selecionar Arquivo' ou arraste e solte um arquivo .zip ou .tar","Navegue pelo conteúdo do arquivo compactado","Baixe arquivos individualmente ou extraia todos"],"media-compressor":["Selecione um arquivo de imagem ou vídeo","Ajuste o controle deslizante de qualidade se necessário","Clique em 'Comprimir' e baixe o arquivo otimizado"],"file-encryptor":["Selecione um arquivo e insira uma senha forte","Escolha entre os modos de criptografia e descriptografia","Baixe o arquivo criptografado/descriptografado com segurança"],"hash-generator":["Digite texto ou selecione um arquivo para gerar o hash","O hash SHA-256 é gerado instantaneamente","Copie o hash ou compare com outro valor"],"file-compressor":["Selecione um ou mais arquivos para compactar","Escolha entre o formato ZIP e TAR","Baixe o arquivo compactado"],"word-counter":["Cole ou digite seu texto na área de entrada","Visualize estatísticas em tempo real (palavras, caracteres, frases)","Copie os resultados ou limpe para recomeçar"],"file-converter":["Selecione um arquivo para converter","Escolha o formato de saída","Baixe o arquivo convertido"],"image-resizer":["Selecione uma imagem para redimensionar","Insira a largura e altura desejadas","Baixe a imagem redimensionada"],"json-formatter":["Cole seus dados JSON no editor","Clique em 'Formatar' para organizar ou 'Minificar' para comprimir","Copie o resultado para sua área de transferência"],"qr-generator":["Insira uma URL, texto ou credenciais de Wi-Fi","O QR Code é gerado instantaneamente","Baixe o QR Code como imagem PNG"],"exif-extractor":["Selecione uma foto (JPEG, HEIC, etc.)","Visualize coordenadas GPS, configurações da câmera e mais","Opcionalmente visualise a localização no Google Maps"],"password-generator":["Defina o comprimento desejado da senha","Escolha quais tipos de caracteres incluir","Clique em 'Gerar' e copie sua senha segura"],"base64-tool":["Digite seu texto ou cole uma string Base64","Escolha entre os modos Codificar ou Decodificar","Copie o resultado para sua área de transferência"],"uuid-generator":["Defina a quantidade de UUIDs a gerar","Escolha a opção de maiúsculas ou minúsculas","Clique em 'Gerar' e copie individualmente ou todos"],"timestamp-converter":["Veja o timestamp Unix atual ao vivo","Digite um timestamp para converter em data","Ou escolha uma data para obter seu timestamp Unix"],"lorem-generator":["Defina o número de palavras a gerar","Ative a opção 'Começar com Lorem ipsum'","Clique em 'Gerar' e copie o texto placeholder"],"case-converter":["Cole ou digite seu texto na área de entrada","Selecione o estilo de caixa desejado nas opções","Copie o resultado convertido"],"color-picker":["Use o seletor de cores para escolher uma cor","Veja os valores HEX, RGB e HSL instantaneamente","Copie qualquer formato com um clique"],"markdown-preview":["Escreva seu Markdown no lado esquerdo","Veja o preview renderizado ao vivo à direita","Suporta títulos, negrito, itálico, código e links"]};
const faq$4 = {"q1":"É seguro usar o SLIT.IO?","a1":"Sim, é 100% seguro. Todos os arquivos e dados são processados localmente no seu navegador. Nada é enviado para nossos servidores.","q2":"Preciso pagar para usar?","a2":"Não, todas as ferramentas são gratuitas e sem anúncios. O projeto é mantido por doações da comunidade.","q3":"Funciona offline?","a3":"Sim! Graças à tecnologia PWA, após o primeiro acesso, a maioria das ferramentas funciona mesmo sem conexão com a internet."};
const tools$5 = /* #__PURE__ */ JSON.parse("{\"background-remover\":{\"title\":\"Removedor de Fundo de Imagem Online Grátis - 100% Automático\",\"description\":\"Remova o fundo de fotos instantaneamente com IA. Alta qualidade, grátis e sem necessidade de cadastro. O processamento é feito 100% no seu navegador.\",\"icon\":\"🖼️\",\"features\":[\"Processamento local via IA (ONNX Runtime)\",\"Mantém a resolução original da imagem\",\"Privacidade total: suas fotos não saem do PC\",\"Exportação em PNG transparente\"],\"faq\":[{\"q\":\"O Removedor de Fundo é gratuito?\",\"a\":\"Sim, o SLIT.IO oferece remoção de fundo totalmente gratuita e ilimitada, sem letras miúdas ou marcas d'água.\"},{\"q\":\"Minhas fotos são enviadas para algum servidor?\",\"a\":\"Não. Diferente de outros sites, nossa IA roda diretamente no seu navegador. Suas imagens nunca saem do seu dispositivo.\"},{\"q\":\"Qual o limite de tamanho de imagem?\",\"a\":\"Não impomos limites rígidos, mas o desempenho depende do seu hardware, já que o processamento é local.\"}]},\"file-decompressor\":{\"title\":\"Descompactador de Arquivos ZIP e TAR Online Grátis\",\"description\":\"Extraia arquivos ZIP e TAR diretamente no seu navegador de forma segura. Descompacte arquivos online sem precisar instalar programas, com total privacidade.\",\"icon\":\"📦\",\"features\":[\"Suporte a formatos .zip e .tar\",\"Extração individual de arquivos\",\"Processamento 100% local (sem upload)\",\"Visualização prévia do conteúdo do pacote\"],\"faq\":[{\"q\":\"Posso extrair arquivos grandes?\",\"a\":\"Sim, desde que seu navegador tenha memória disponível. O SLIT.IO processa tudo localmente, então não há limites de upload.\"},{\"q\":\"O site suporta arquivos com senha?\",\"a\":\"Atualmente suportamos extração de arquivos ZIP e TAR padrão. Suporte a senhas está em nosso roadmap.\"}]},\"media-compressor\":{\"title\":\"Compressor de Vídeo e Imagem Online sem Perda de Qualidade\",\"description\":\"Reduza o tamanho de vídeos MP4 e imagens PNG/JPG/WEBP mantendo a máxima qualidade. Compressor de mídia online gratuito e focado em privacidade.\",\"icon\":\"🗜️\",\"features\":[\"Compressão de vídeo via FFmpeg WASM\",\"Ajuste de qualidade personalizado\",\"Privacidade total: mídia processada localmente\",\"Suporte a MP4, WebM, PNG, JPG e WEBP\"],\"faq\":[{\"q\":\"A qualidade do vídeo diminui muito?\",\"a\":\"Você tem controle total sobre o nível de qualidade. Nossa ferramenta busca o melhor equilíbrio entre tamanho e nitidez.\"},{\"q\":\"Quanto tempo demora para comprimir?\",\"a\":\"Depende do poder de processamento do seu dispositivo, pois usamos o hardware local para garantir sua privacidade.\"}]},\"file-encryptor\":{\"title\":\"Criptografia de Arquivos AES-256 Online e Segura\",\"description\":\"Proteja seus arquivos com criptografia militar AES-256 bits diretamente no navegador. Criptografe e descriptografe arquivos localmente com senha.\",\"icon\":\"🔒\",\"features\":[\"Algoritmo AES-GCM de 256 bits\",\"Derivação de chave segura (PBKDF2)\",\"Processamento local via Web Crypto API\",\"Funciona totalmente offline após carregar\"],\"faq\":[{\"q\":\"O SLIT.IO guarda minha senha?\",\"a\":\"Nunca. Sua senha e seus arquivos nunca saem do seu computador. Se você esquecer a senha, não poderemos recuperar os dados.\"},{\"q\":\"É seguro enviar arquivos sensíveis?\",\"a\":\"Sim, porque você não 'envia'. A criptografia acontece no seu navegador. É como usar um software local, mas sem instalar nada.\"}]},\"hash-generator\":{\"title\":\"Gerador de Hash SHA-256 Online e Seguro\",\"description\":\"Gere hashes SHA-256 para qualquer texto ou arquivo. Verifique integridade de arquivos online gratuitamente com processamento 100% local.\",\"icon\":\"🔢\",\"features\":[\"Hashes instantâneos para textos e arquivos\",\"Comparação de hashes integrada\",\"Privacidade total via Web Crypto API\",\"Interface limpa e fácil de usar\"],\"faq\":[{\"q\":\"O que é um hash SHA-256?\",\"a\":\"É uma assinatura digital única para seus dados. Se um single bit mudar no arquivo, o hash será completamente diferente.\"},{\"q\":\"Posso gerar hash de arquivos grandes?\",\"a\":\"Sim, nossa ferramenta processa o arquivo em blocos localmente, permitindo verificar arquivos de vários GBs com segurança.\"}]},\"file-compressor\":{\"title\":\"Compressor de Arquivos ZIP Online Grátis\",\"description\":\"Crie arquivos ZIP a partir de múltiplos arquivos de forma fácil e segura. Comprima arquivos online sem enviar seus dados para a nuvem.\",\"icon\":\"📁\",\"features\":[\"Criação de pacotes ZIP em tempo real\",\"Compressão DEFLATE de alta eficiência\",\"Sem limites de quantidade de arquivos\",\"Privacidade total: arquivos processados localmente\"],\"faq\":[{\"q\":\"Existe limite de arquivos para o ZIP?\",\"a\":\"Não impomos limites. O único limite é a capacidade de memória e processamento do seu dispositivo.\"}]},\"word-counter\":{\"title\":\"Contador de Palavras e Caracteres Online Grátis\",\"description\":\"Conte palavras, caracteres, sentenças e parágrafos em tempo real. Analise o tempo de leitura e fala do seu texto gratuitamente.\",\"icon\":\"📝\",\"features\":[\"Contagem em tempo real\",\"Estimativa de tempo de leitura e fala\",\"Estatísticas detalhadas de parágrafos\",\"Processamento local instantâneo\"],\"faq\":[{\"q\":\"Meus textos são salvos?\",\"a\":\"Não. Todo o processamento de texto ocorre na memória do seu navegador e é descartado assim que você fecha a página.\"}]},\"file-converter\":{\"title\":\"Conversor de Arquivos Online Grátis - Imagem, PDF e JSON\",\"description\":\"Converta imagens, PDFs, JSON e CSV diretamente no seu navegador. Conversor de arquivos seguro, rápido e sem necessidade de upload para nuvem.\",\"icon\":\"🔄\",\"features\":[\"Conversão entre formatos de imagem (PNG, JPG, WEBP)\",\"Extração de páginas de PDF para imagem\",\"Conversor JSON para CSV e vice-versa\",\"Processamento local via Canvas e PDF.js\"],\"faq\":[{\"q\":\"Posso converter PDF para Word?\",\"a\":\"Atualmente focamos em conversões visuais e de dados (PDF para Imagem, JSON para CSV). Mais formatos em breve!\"}]},\"image-resizer\":{\"title\":\"Redimensionador de Imagens Online Grátis\",\"description\":\"Altere as dimensões de suas imagens sem perder qualidade. Redimensione fotos online de forma segura e rápida com processamento local.\",\"icon\":\"📏\",\"features\":[\"Redimensionamento por largura e altura\",\"Manutenção da proporção original\",\"Processamento via Canvas API\",\"Privacidade garantida: fotos não saem do PC\"],\"faq\":[{\"q\":\"A imagem perde qualidade ao redimensionar?\",\"a\":\"Usamos algoritmos de interpolação do navegador para garantir que a imagem permaneça nítida nas novas dimensões.\"}]},\"json-formatter\":{\"title\":\"Formatador e Validador JSON Online\",\"description\":\"Valide e formate seu código JSON instantaneamente. Ferramenta online gratuita para desenvolvedores com foco em velocidade e privacidade.\",\"icon\":\"{}\",\"features\":[\"Embelezamento (Prettify) instantâneo\",\"Minificação de JSON\",\"Validação de sintaxe em tempo real\",\"Processamento local seguro\"],\"faq\":[{\"q\":\"É seguro colar dados de produção aqui?\",\"a\":\"Sim. Diferente de outros formatadores, o SLIT.IO não envia seus dados para um servidor. O processamento é 100% no seu computador.\"}]},\"qr-generator\":{\"title\":\"Gerador de QR Code Online Grátis e Personalizado\",\"description\":\"Crie códigos QR para links, textos ou Wi-Fi. Gere seu QR Code instantaneamente e com total privacidade, sem rastreamento.\",\"icon\":\"📱\",\"features\":[\"Geração instantânea de QR Code\",\"Download em formato PNG de alta resolução\",\"Sem expiração: seus códigos duram para sempre\",\"Privacidade total: dados não são rastreados\"],\"faq\":[{\"q\":\"Os QR Codes expiram?\",\"a\":\"Não. Os códigos gerados são estáticos e funcionarão para sempre, sem cobranças ou redirecionamentos.\"}]},\"exif-extractor\":{\"title\":\"Leitor de Metadados EXIF Online - Ver GPS de Fotos\",\"description\":\"Extraia informações ocultas de suas fotos, como coordenadas GPS, modelo da câmera e data. Visualize metadados EXIF com total privacidade.\",\"icon\":\"ℹ️\",\"features\":[\"Visualização de coordenadas GPS no mapa\",\"Dados técnicos da câmera (ISO, Foco, etc.)\",\"Privacidade total: metadados lidos localmente\",\"Suporte a JPEG, HEIC e muito mais\"],\"faq\":[{\"q\":\"Como remover os metadados?\",\"a\":\"Ao usar nosso Compressor de Mídia, os metadados sensíveis são removidos automaticamente para sua proteção.\"}]},\"password-generator\":{\"title\":\"Gerador de Senha Online Grátis - Forte e Seguro\",\"description\":\"Gere senhas fortes e aleatórias instantaneamente. Controle o comprimento, maiúsculas, minúsculas, números e símbolos. Tudo gerado no seu navegador.\",\"icon\":\"🔑\",\"features\":[\"Geração aleatória criptograficamente segura\",\"Comprimento personalizável (8-64 caracteres)\",\"Incluir/excluir maiúsculas, números, símbolos\",\"Indicador de força instantâneo\"],\"faq\":[{\"q\":\"As senhas geradas são seguras?\",\"a\":\"Sim. As senhas são geradas usando crypto.getRandomValues(), que utiliza a fonte aleatória criptográfica do sistema operacional.\"}]},\"base64-tool\":{\"title\":\"Codificador e Decodificador Base64 Online Grátis\",\"description\":\"Codifique texto em Base64 ou decodifique Base64 para texto instantaneamente. Suporte completo a Unicode incluindo emojis. Tudo processado localmente.\",\"icon\":\"🔐\",\"features\":[\"Codificar e decodificar Base64\",\"Suporte completo a Unicode incluindo emojis\",\"Conversão instantânea\",\"Processamento 100% no navegador\"],\"faq\":[{\"q\":\"O que é Base64?\",\"a\":\"Base64 é um esquema de codificação que representa dados binários como texto ASCII, comumente usado para incorporar dados em URLs e emails.\"}]},\"uuid-generator\":{\"title\":\"Gerador de UUID v4 Online Grátis\",\"description\":\"Gere UUID v4 (aleatório) instantaneamente. Escolha maiúsculas ou minúsculas, gere múltiplos UUIDs de uma vez. Tudo local e privado.\",\"icon\":\"🆔\",\"features\":[\"Gerar UUID v4 (criptograficamente aleatório)\",\"Opção de maiúsculas/minúsculas\",\"Gere até 100 UUIDs de uma vez\",\"Copiar com um clique\"],\"faq\":[{\"q\":\"O que é um UUID?\",\"a\":\"Um UUID (Identificador Universalmente Único) é um identificador de 128 bits usado para identificar informações de forma única em sistemas de computador.\"}]},\"timestamp-converter\":{\"title\":\"Conversor de Timestamp Unix Online Grátis\",\"description\":\"Converta entre timestamps Unix e datas legíveis instantaneamente. Timestamp atual ao vivo. Tudo local.\",\"icon\":\"⏱️\",\"features\":[\"Timestamp Unix atual ao vivo\",\"Conversão de timestamp para data\",\"Conversão de data para timestamp\",\"Resultados instantâneos, sem upload\"],\"faq\":[{\"q\":\"O que é um timestamp Unix?\",\"a\":\"Um timestamp Unix é o número de segundos desde 1 de janeiro de 1970 (UTC), também conhecido como época Unix.\"}]},\"lorem-generator\":{\"title\":\"Gerador Lorem Ipsum Online Grátis\",\"description\":\"Gere texto placeholder instantaneamente. Escolha a quantidade de palavras. Perfeito para layouts e testes de design.\",\"icon\":\"📄\",\"features\":[\"Contagem de palavras personalizável (10-5000)\",\"Opção de começar com 'Lorem ipsum'\",\"Geração instantânea\",\"Copiar com um clique\"],\"faq\":[{\"q\":\"O que é Lorem Ipsum?\",\"a\":\"Lorem Ipsum é um texto placeholder amplamente utilizado na indústria de design e impressão para demonstrar a forma visual de um documento.\"}]},\"case-converter\":{\"title\":\"Conversor de Caixa de Texto Online Grátis\",\"description\":\"Converta texto para minúsculas, MAIÚSCULAS, camelCase, snake_case, kebab-case, PascalCase e muito mais. Conversão instantânea.\",\"icon\":\"🔤\",\"features\":[\"8 estilos: minúscula, maiúscula, título, frase, camel, snake, kebab, pascal\",\"Conversão instantânea\",\"Copiar com um clique\",\"Funciona com qualquer texto\"],\"faq\":[{\"q\":\"O que é camelCase?\",\"a\":\"camelCase é uma convenção de nomenclatura onde cada palavra começa com letra maiúscula, exceto a primeira, como 'meuNomeVariavel'.\"}]},\"color-picker\":{\"title\":\"Seletor de Cores Online Grátis - HEX, RGB, HSL\",\"description\":\"Escolha qualquer cor e veja instantaneamente seus valores HEX, RGB e HSL. Pré-visualização visual. Tudo no navegador.\",\"icon\":\"🎨\",\"features\":[\"Seletor de cores nativo\",\"Conversão HEX, RGB, HSL\",\"Pré-visualização ao vivo\",\"Copiar valores com um clique\"],\"faq\":[{\"q\":\"O que é cor HEX?\",\"a\":\"Cor HEX é um número hexadecimal de 6 dígitos representando valores RGB, como #6b21a8 para roxo.\"}]},\"markdown-preview\":{\"title\":\"Editor e Preview Markdown Online Grátis\",\"description\":\"Escreva Markdown à esquerda, veja o resultado renderizado à direita. Suporta títulos, negrito, itálico, código, links e listas. Tudo no navegador.\",\"icon\":\"📑\",\"features\":[\"Preview em tempo real\",\"Suporta títulos, negrito, itálico, código\",\"Suporte a links e listas\",\"Editor e preview lado a lado\"],\"faq\":[{\"q\":\"O que é Markdown?\",\"a\":\"Markdown é uma linguagem de formatação leve usada para formatar texto simples, comumente usada em documentação, READMEs e fóruns.\"}]},\"jwt-decoder\":{\"title\":\"Decodificador JWT\",\"description\":\"Decodifique e inspecione tokens JWT instantaneamente no seu navegador. Visualize cabeçalho, payload e assinatura.\",\"icon\":\"🔑\",\"features\":[\"Decodifica tokens JWT instantaneamente\",\"Mostra cabeçalho, payload e assinatura\",\"Formata datas automaticamente\",\"100% no lado do cliente\"],\"faq\":[{\"q\":\"O que é um JWT?\",\"a\":\"JSON Web Token é um meio compacto e URL-safe de representar declarações entre duas partes.\"},{\"q\":\"Meus dados são enviados para um servidor?\",\"a\":\"Não. Tudo é decodificado localmente no seu navegador.\"}]},\"regex-tester\":{\"title\":\"Testador de Regex\",\"description\":\"Teste expressões regulares instantaneamente com correspondência e destaque ao vivo.\",\"icon\":\"🔍\",\"features\":[\"Correspondência ao vivo com destaque\",\"Suporta flags g, i, m, s\",\"Mostra grupos e índices\",\"Exibição de erro para padrões inválidos\"],\"faq\":[{\"q\":\"Que sintaxe regex é suportada?\",\"a\":\"Sintaxe regex completa do JavaScript incluindo grupos de captura e quantificadores.\"},{\"q\":\"As correspondências são destacadas?\",\"a\":\"Sim, todas as correspondências são destacadas em amarelo no texto de teste.\"}]},\"text-diff\":{\"title\":\"Comparador de Diferenças\",\"description\":\"Compare dois textos lado a lado com diferenças codificadas por cores.\",\"icon\":\"📊\",\"features\":[\"Comparação lado a lado\",\"Adições e remoções codificadas por cores\",\"Opção de formatação JSON\",\"Inverta painéis com um clique\"],\"faq\":[{\"q\":\"Como funciona o algoritmo?\",\"a\":\"Usa o algoritmo LCS (Longest Common Subsequence) para encontrar a edição mínima.\"},{\"q\":\"Posso comparar JSON?\",\"a\":\"Sim, use o botão Formatar para formatar o JSON antes de comparar.\"}]}}");
const blog$4 = {"title":"Blog","description":"Artigos sobre privacidade, processamento client-side e ferramentas de desenvolvimento web.","backToList":"Voltar para todos os artigos","readMore":"Leia mais","minRead":"min de leitura","minutesShort":"min"};
const footer$4 = {"rights":"Todos os direitos reservados.","navigation":"Navegação","community":"Comunidade","supportTitle":"Apoie-nos","supportText":"Gostou do SLIT.IO? Considere apoiar o projeto!","tools":"Ferramentas","feedback":"Feedback","about":"Sobre","privacy":"Privacidade"};
const theme$4 = {"toggle":"Alternar tema"};
const search$4 = {"clear":"Limpar busca","noResultsFeedback":"Não encontrou uma ferramenta? Sugira uma!","suggestTool":"Sugerir uma ferramenta"};
const recentTools$4 = {"title":"Usados Recentemente"};
const feedbackPage$4 = {"title":"Deixe seu Feedback","description":"Sua opinião é muito importante para nós! Use o formulário abaixo para sugerir novas ferramentas, relatar problemas ou simplesmente dizer qual sua ferramenta favorita.","thanks":"Agradecemos seu tempo e sua contribuição!","sendAnother":"Enviar outro"};
const supportPage$4 = {"title":"Apoie o SLIT.IO","description":"O SLIT.IO é um projeto independente, mantido com o objetivo de fornecer ferramentas úteis, gratuitas e que respeitam sua privacidade. Se você acha este site útil, considere fazer uma pequena contribuição. Sua ajuda é fundamental para cobrir os custos de manutenção e para o desenvolvimento de novas funcionalidades!"};
const toolPage$4 = {"faq":"Perguntas Frequentes","related":"Ferramentas Relacionadas","howToUse":"Como Usar","whyChoose":"Por que Escolher o SLIT.IO","step1":"Passo 1","step2":"Passo 2","step3":"Passo 3","whyLocal":"100% Local","whyLocalDesc":"Seus arquivos nunca saem do seu navegador. Tudo é processado localmente usando JavaScript e WebAssembly.","whyFree":"Totalmente Gratuito","whyFreeDesc":"Sem taxas ocultas, sem marcas d'água, sem cadastro necessário. Todas as ferramentas são 100% gratuitas.","whyPrivacy":"Privacidade em Primeiro Lugar","whyPrivacyDesc":"Sem coleta de dados, sem cookies de rastreamento, sem processamento no servidor. Sua privacidade é garantida.","supportCta":"Gostou desta ferramenta? Considere apoiar o projeto para que ele continue gratuito e sem anúncios.","supportButton":"Apoiar o Projeto"};
const components$4 = /* #__PURE__ */ JSON.parse("{\"jsonFormatter\":{\"placeholder\":\"Cole seu JSON aqui...\",\"format\":\"Formatar JSON\",\"minify\":\"Minificar JSON\",\"validate\":\"Validar JSON\",\"invalid\":\"JSON Inválido!\",\"valid\":\"JSON Válido!\",\"clear\":\"Limpar\",\"copy\":\"Copiar\",\"copied\":\"Copiado!\"},\"qrGenerator\":{\"placeholder\":\"Digite a URL ou texto para o QR Code...\",\"download\":\"Baixar QR Code\",\"error\":\"Erro ao gerar QR Code\",\"preview\":\"Pré-visualização do QR Code\"},\"exifExtractor\":{\"selectImage\":\"Selecionar Foto\",\"noExif\":\"Nenhum metadado EXIF encontrado nesta imagem.\",\"basicInfo\":\"Informações Básicas\",\"cameraSettings\":\"Configurações da Câmera\",\"location\":\"Localização\",\"make\":\"Fabricante\",\"model\":\"Modelo\",\"software\":\"Software\",\"dateTime\":\"Data/Hora\",\"exposure\":\"Exposição\",\"aperture\":\"Abertura\",\"iso\":\"ISO\",\"focalLength\":\"Distância Focal\",\"gps\":\"Coordenadas GPS\",\"readingMetadata\":\"Lendo metadados...\",\"viewOnMaps\":\"Ver no Google Maps\",\"noGps\":\"Nenhuma coordenada GPS encontrada\",\"altPreview\":\"Pré-visualização da foto\",\"errorParsing\":\"Erro ao analisar dados EXIF\",\"showAllTags\":\"Mostrar todas as tags\",\"hideAllTags\":\"Ocultar tags\"},\"loading\":{\"message\":\"Carregando ferramenta...\",\"error\":\"Erro: A ferramenta com ID \\\"{id}\\\" não pôde ser encontrada ou não foi implementada.\",\"fallbackError\":\"Algo deu errado ao carregar esta ferramenta. Por favor, tente recarregar a página.\",\"genericPhrases\":[\"Aguarde um momento, a mágica está acontecendo...\",\"Processando seus arquivos...\",\"Quase lá! Tomando um café enquanto processamos...\",\"Trabalhando duro para deixar tudo perfeito.\",\"Só mais um instante...\",\"Estamos fazendo o nosso melhor!\",\"Contando os pixels... são muitos!\",\"Compactando, criptografando, convertendo... ufa!\",\"Seus arquivos estão em boas mãos.\"]},\"fileCompressor\":{\"selectFiles\":\"Selecionar Arquivos\",\"filesSelected\":\"arquivo(s) selecionado(s)\",\"compressButton\":\"Comprimir\",\"compressing\":\"Comprimindo arquivos...\",\"selectedFilesTitle\":\"Arquivos Selecionados:\",\"compressedFileReadyTitle\":\"Arquivo Comprimido Pronto!\",\"download\":\"Download\",\"downloadNameZip\":\"arquivos.zip\",\"downloadNameTar\":\"arquivos.tar\",\"errorNoFiles\":\"Por favor, selecione pelo menos um arquivo para comprimir.\",\"dragAndDrop\":\"Arraste e solte os arquivos aqui\",\"clear\":\"Limpar\",\"outputFormat\":\"Formato de Saída\",\"errorCompressing\":\"Ocorreu um erro ao comprimir os arquivos:\"},\"mediaCompressor\":{\"selectImage\":\"Selecionar Imagem ou Vídeo\",\"quality\":\"Qualidade\",\"compressButton\":\"Comprimir Imagem\",\"compressVideoButton\":\"Comprimir Vídeo\",\"processing\":\"Comprimindo mídia...\",\"original\":\"Original\",\"compressed\":\"Comprimida\",\"reduction\":\"de redução\",\"waiting\":\"Aguardando compressão...\",\"errorInvalidFile\":\"Por favor, selecione um arquivo de imagem ou vídeo válido (JPEG, PNG, WEBP, MP4, WebM, OGG).\",\"errorCanvas\":\"Não foi possível obter o contexto do canvas.\",\"dragAndDrop\":\"Arraste e solte uma imagem ou vídeo aqui\",\"selectAnother\":\"Selecionar outro arquivo\",\"downloadPrefix\":\"comprimido\",\"download\":\"Download\",\"errorWorker\":\"Erro ao carregar o processador de mídia. Tente novamente.\",\"errorLoadFFmpeg\":\"Erro ao carregar o processador de vídeo. Tente novamente.\",\"errorCompressVideo\":\"Erro ao comprimir o vídeo. Tente novamente.\",\"estimated\":\"Estimado\"},\"fileConverter\":{\"selectFile\":\"Selecionar Arquivo\",\"convertTo\":\"Converter para:\",\"convert\":\"Converter\",\"converting\":\"Convertendo arquivo...\",\"download\":\"Download\",\"original\":\"Original\",\"converted\":\"Convertido\",\"waiting\":\"Aguardando conversão...\",\"errorInvalidFile\":\"Por favor, selecione um arquivo válido (imagem, PDF, JSON, CSV).\",\"errorCanvas\":\"Não foi possível obter o contexto do canvas.\",\"errorConversionFailed\":\"A conversão falhou. Por favor, tente novamente.\",\"errorConversion\":\"Erro na conversão:\",\"errorInvalidJson\":\"JSON inválido ou vazio. Certifique-se de que é um array de objetos.\",\"errorParsingJson\":\"Erro ao analisar o JSON. Verifique a sintaxe.\",\"errorInvalidCsv\":\"CSV inválido ou vazio. Certifique-se de que possui cabeçalhos e dados.\",\"errorParsingCsv\":\"Erro ao analisar o CSV. Verifique a sintaxe.\",\"noPreview\":\"Sem pré-visualização\"},\"fileEncryptor\":{\"encrypt\":\"Criptografar Arquivo\",\"decrypt\":\"Descriptografar Arquivo\",\"passwordPlaceholder\":\"Digite sua senha secreta\",\"processing\":\"Processando...\",\"encryptButton\":\"Criptografar Arquivo\",\"decryptButton\":\"Descriptografar Arquivo\",\"result\":\"Resultado:\",\"errorFillFile\":\"Por favor, selecione um arquivo e digite a senha.\",\"errorFillEncryptedFile\":\"Por favor, selecione um arquivo criptografado e digite a senha.\",\"errorDecrypt\":\"Erro ao descriptografar. Verifique a senha ou o arquivo cifrado.\",\"errorEncrypt\":\"Erro ao criptografar. Tente novamente.\",\"errorCryptoNotAvailable\":\"Recursos de criptografia não estão disponíveis neste navegador ou contexto. Por favor, certifique-se de estar usando um navegador moderno sobre HTTPS.\",\"dragAndDrop\":\"Arraste e solte um arquivo aqui\",\"selectFile\":\"Selecionar Arquivo\",\"download\":\"Download\",\"passwordStrength\":\"Força da Senha\",\"strengthWeak\":\"Fraca\",\"strengthMedium\":\"Média\",\"strengthStrong\":\"Forte\",\"strengthVeryStrong\":\"Muito Forte\"},\"passwordGenerator\":{\"placeholder\":\"Clique em 'Gerar' para criar uma senha\",\"generate\":\"Gerar Senha\",\"length\":\"Comprimento\",\"uppercase\":\"Maiúsculas (A-Z)\",\"lowercase\":\"Minúsculas (a-z)\",\"numbers\":\"Números (0-9)\",\"symbols\":\"Símbolos (!@#$...)\",\"copied\":\"Copiado!\",\"outputLabel\":\"Senha gerada\",\"noCharset\":\"Selecione pelo menos um tipo de caractere\",\"strength\":{\"weak\":\"Fraca\",\"medium\":\"Média\",\"strong\":\"Forte\"}},\"base64\":{\"encode\":\"Codificar\",\"decode\":\"Decodificar\",\"inputLabel\":\"Texto de entrada\",\"inputPlaceholder\":\"Digite o texto para codificar...\",\"inputPlaceholderDecode\":\"Digite a string Base64 para decodificar...\",\"encodeButton\":\"Codificar em Base64\",\"decodeButton\":\"Decodificar de Base64\",\"result\":\"Resultado\",\"copy\":\"Copiar\",\"copied\":\"Copiado!\",\"error\":\"Entrada inválida. Verifique seu texto.\"},\"uuid\":{\"count\":\"Quantidade\",\"uppercase\":\"Maiúsculas\",\"generate\":\"Gerar\",\"copyAll\":\"Copiar Todos\",\"copied\":\"Copiado!\",\"copiedAll\":\"Todos os UUIDs copiados!\"},\"timestamp\":{\"current\":\"Timestamp Unix Atual\",\"tsToDate\":\"Timestamp → Data\",\"tsPlaceholder\":\"Digite o timestamp Unix...\",\"dateToTs\":\"Data → Timestamp\",\"invalidTimestamp\":\"Timestamp inválido\",\"invalidDate\":\"Data inválida\",\"copied\":\"Copiado!\"},\"lorem\":{\"wordCount\":\"Contagem de palavras\",\"startLorem\":\"Começar com 'Lorem ipsum'\",\"generate\":\"Gerar\",\"copy\":\"Copiar\",\"copied\":\"Copiado!\",\"charCount\":\"Caracteres\"},\"caseConverter\":{\"inputLabel\":\"Texto de entrada\",\"placeholder\":\"Digite o texto para converter...\",\"result\":\"Resultado\",\"copy\":\"Copiar\",\"copied\":\"Copiado!\",\"cases\":{\"lowercase\":\"minúsculas\",\"uppercase\":\"MAIÚSCULAS\",\"titlecase\":\"Primeira Maiúscula\",\"sentencecase\":\"Primeira letra da frase\",\"camelcase\":\"camelCase\",\"snakecase\":\"snake_case\",\"kebabcase\":\"kebab-case\",\"pascalcase\":\"PascalCase\"}},\"colorPicker\":{\"pickerLabel\":\"Seletor de cores\",\"preview\":\"Pré-visualização da Cor\",\"copied\":\"Copiado!\"},\"markdown\":{\"input\":\"Markdown\",\"preview\":\"Pré-visualização\"},\"hashGenerator\":{\"placeholder\":\"Digite o texto para gerar o hash SHA-256...\",\"generating\":\"Gerando...\",\"generateButton\":\"Gerar Hash\",\"generatedHash\":\"Hash SHA-256 Gerado:\",\"verifyOptional\":\"Verificar Hash (Opcional):\",\"verifyPlaceholder\":\"Cole um hash para comparar...\",\"match\":\"✅ Hashes correspondem!\",\"noMatch\":\"❌ Hashes NÃO correspondem!\",\"errorGeneratingHash\":\"Erro ao gerar o hash.\",\"errorCryptoNotAvailable\":\"Recursos de criptografia não estão disponíveis neste navegador ou contexto. Por favor, certifique-se de estar usando um navegador moderno sobre HTTPS.\",\"clear\":\"Limpar\",\"copy\":\"Copiar\",\"copied\":\"Copiado!\"},\"backgroundRemover\":{\"selectImage\":\"Selecionar Imagem\",\"processing\":\"Processando...\",\"original\":\"Original\",\"result\":\"Resultado\",\"waiting\":\"Aguardando imagem...\",\"resultHere\":\"O resultado aparecerá aqui.\",\"download\":\"Download\",\"errorProcessing\":\"Erro: O processamento da imagem não retornou um resultado válido.\",\"dragAndDrop\":\"Arraste e solte uma imagem aqui\",\"selectAnother\":\"Selecionar outra imagem\",\"errorInvalidFile\":\"Por favor, selecione um arquivo de imagem válido.\",\"altResult\":\"Imagem com fundo removido\",\"downloadName\":\"sem-fundo\",\"loadingPhrases\":[\"Aguarde um momento, a mágica está acontecendo...\",\"Estamos removendo o fundo, pixel por pixel!\",\"Quase lá! Tomando um café enquanto processamos...\",\"Não se preocupe, não vamos remover seu bom humor!\",\"Contando os pixels... são muitos!\",\"Processando sua imagem mais rápido que um raio (quase)!\",\"Preparando a imagem para o seu próximo grande projeto.\",\"Aguarde, estamos dando um trato na sua foto.\",\"Seu fundo está prestes a desaparecer!\",\"Estamos trabalhando duro para deixar sua imagem perfeita.\"]},\"wordCounter\":{\"placeholder\":\"Cole seu texto aqui...\",\"words\":\"Palavras\",\"characters\":\"Caracteres\",\"sentences\":\"Sentenças\",\"paragraphs\":\"Parágrafos\",\"readingTime\":\"Tempo de Leitura\",\"speakingTime\":\"Tempo de Fala\",\"minutes\":\"min\",\"seconds\":\"seg\",\"clear\":\"Limpar\",\"copy\":\"Copiar\",\"copied\":\"Copiado!\"},\"fileDecompressor\":{\"readingArchive\":\"Lendo arquivo...\",\"selectArchive\":\"Selecionar Arquivo\",\"fileContents\":\"Conteúdo do Arquivo:\",\"fileName\":\"Nome do Arquivo\",\"size\":\"Tamanho\",\"action\":\"Ação\",\"folder\":\"Pasta\",\"download\":\"Download\",\"errorInvalidArchive\":\"Por favor, selecione um arquivo .zip ou .tar válido.\",\"errorReadingArchive\":\"Ocorreu um erro ao ler o arquivo. Ele pode estar corrompido ou não é um formato suportado.\",\"dragAndDrop\":\"Arraste e solte um arquivo .zip ou .tar aqui\",\"selectAnother\":\"Selecionar outro arquivo\"},\"imageResizer\":{\"selectImage\":\"Selecionar Imagem\",\"dragAndDrop\":\"Arraste e solte uma imagem aqui\",\"errorInvalidFile\":\"Por favor, selecione um arquivo de imagem válido.\",\"original\":\"Original\",\"resized\":\"Redimensionada\",\"waiting\":\"Aguardando redimensionamento...\",\"width\":\"Largura\",\"height\":\"Altura\",\"resizeButton\":\"Redimensionar Imagem\",\"resizing\":\"Redimensionando imagem...\",\"download\":\"Download\",\"errorDimensions\":\"Por favor, insira largura e altura válidas.\",\"errorCanvas\":\"Não foi possível obter o contexto do canvas.\",\"errorLoadingImage\":\"Erro ao carregar a imagem.\",\"errorReadingFile\":\"Erro ao ler o arquivo.\"},\"feedbackForm\":{\"nameLabel\":\"Nome\",\"namePlaceholder\":\"Seu nome (opcional)\",\"emailLabel\":\"Email\",\"emailPlaceholder\":\"Seu email (para contato)\",\"messageLabel\":\"Mensagem\",\"messagePlaceholder\":\"Sua mensagem...\",\"submitButton\":\"Enviar Feedback\",\"sending\":\"Enviando...\",\"successMessage\":\"Feedback enviado com sucesso! Obrigado.\",\"errorMessage\":\"Erro ao enviar. Tente novamente mais tarde.\",\"successHeading\":\"Sucesso!\"},\"jwt\":{\"placeholder\":\"Cole seu token JWT aqui...\",\"decodeButton\":\"Decodificar JWT\",\"paste\":\"Colar da Área de Transferência\",\"copied\":\"Copiado para a área de transferência\",\"empty\":\"Por favor, insira um token JWT\",\"invalid\":\"Formato JWT inválido. Esperado 3 partes separadas por pontos.\",\"decodeError\":\"Falha ao decodificar o token. Verifique o formato.\",\"copy\":\"Copiar\"},\"regex\":{\"pattern\":\"Padrão Regex\",\"patternPlaceholder\":\"ex. ^\\\\d{3}-\\\\d{4}$\",\"testString\":\"Texto de Teste\",\"testPlaceholder\":\"Digite o texto para testar contra o padrão...\",\"result\":\"Resultado da Correspondência\",\"matchDetails\":\"Detalhes da Correspondência\",\"invalidPattern\":\"Padrão de expressão regular inválido\",\"copied\":\"Copiado para a área de transferência\"},\"diff\":{\"left\":\"Original\",\"right\":\"Modificado\",\"leftPlaceholder\":\"Cole o texto original aqui...\",\"rightPlaceholder\":\"Cole o texto modificado aqui...\",\"compare\":\"Comparar\",\"swap\":\"Inverter\",\"clear\":\"Limpar\",\"formatJson\":\"Formatar JSON\",\"formatted\":\"Texto formatado como JSON\",\"added\":\"adicionados\",\"removed\":\"removidos\",\"unchanged\":\"inalterados\"}}");
const privacyPage$4 = {"title":"Política de Privacidade","lastUpdated":"Última atualização: Julho de 2026","intro":"O SLIT.IO é construído sobre uma base de privacidade. Esta política explica como tratamos seus dados — ou mais precisamente, como não tratamos.","section1Title":"1. Sem Coleta de Dados","section1":"O SLIT.IO não coleta, armazena ou transmite nenhum dado pessoal. Todas as ferramentas processam arquivos e textos inteiramente no seu navegador usando JavaScript e WebAssembly. Nenhum dado sai do seu dispositivo.","section2Title":"2. Sem Processamento no Servidor","section2":"Quando você usa qualquer ferramenta no SLIT.IO — seja comprimir uma imagem, encriptar um arquivo, contar palavras ou remover um fundo — o processamento acontece 100% localmente no seu navegador. Seus arquivos nunca são enviados para nenhum servidor.","section3Title":"3. Análises","section3":"Utilizamos o Vercel Web Analytics e Speed Insights, que coletam métricas anônimas e agregadas de visualização de página e desempenho. Esses dados são não-pessoais e não podem ser usados para identificar usuários individuais. Nenhum cookie é definido para fins de análise.","section4Title":"4. Cookies","section4":"O SLIT.IO usa apenas uma entrada de armazenamento local para lembrar sua preferência de tema (modo claro/escuro). Nenhum cookie de rastreamento é utilizado.","section5Title":"5. Serviços de Terceiros","section5":"Algumas ferramentas baixam modelos de processamento (como modelos ONNX para remoção de fundo) de CDNs de terceiros. Esses downloads são anônimos — nenhuma informação pessoal é enviada. Nenhum outro serviço de terceiros tem acesso aos seus dados.","section6Title":"6. Contato","section6":"Se você tem dúvidas sobre esta política de privacidade, você pode nos contatar através do formulário de feedback."};
const aboutPage$4 = {"title":"Sobre o SLIT.IO","description":"O SLIT.IO é uma coleção aberta de utilitários web que rodam inteiramente no seu navegador. Rápidos, seguros e privados.","missionTitle":"Nossa Missão","mission":"Fornecer ferramentas web poderosas, gratuitas e que respeitam a privacidade, que qualquer pessoa pode usar sem instalar software ou criar contas.","howTitle":"Como Funciona","how":"Cada ferramenta usa tecnologias web modernas — JavaScript, WebAssembly, Canvas e a Web Crypto API — para processar seus arquivos diretamente no seu navegador. Nada é enviado para um servidor.","openSourceTitle":"Código Aberto","openSource":"O SLIT.IO é de código aberto. Você pode ver o código, reportar problemas ou contribuir no GitHub.","github":"Ver no GitHub","feedbackTitle":"Entre em Contato","feedback":"Tem uma sugestão, encontrou um bug ou quer colaborar? Adoraríamos ouvir você."};
const notFound$4 = {"title":"Página Não Encontrada - SLIT.IO","description":"A página que você procura não existe.","heading":"404","message":"Página não encontrada.","backHome":"Voltar ao início"};
const supportFab$4 = {"openLabel":"Apoiar o projeto","title":"Apoie o SLIT.IO","description":"Ajude a manter o projeto gratuito e sem anúncios.","kofi":"Pague um café","pix":"Copiar chave PIX","paypal":"PayPal","viewAll":"Ver todas as opções","copied":"Copiado!"};
const homepage$4 = {"openSource":"Código Aberto no GitHub","mitLicense":"Licença MIT","clientSide":"100% no Cliente","whyTitle":"Por que o SLIT.IO?","ffmpegTitle":"FFmpeg no Navegador","ffmpegDesc":"Compressão de vídeo com FFmpeg compilado para WebAssembly. Processe MP4, WebM e mais sem enviar nada.","aiTitle":"Remoção de Fundo com IA","aiDesc":"Remova fundos de imagens usando modelos de IA ONNX Runtime rodando inteiramente no seu navegador. Sem servidor, sem envio.","zeroTitle":"Zero Coleta de Dados","zeroDesc":"Sem contas, sem rastreamento, sem cookies. Tudo roda localmente usando Web Crypto API e APIs modernas do navegador.","techTitle":"Stack Tecnológico Confiável","videoProcessing":"Processamento de vídeo","aiInference":"Inferência de IA","modernFramework":"Framework moderno","feedbackTitle":"Não encontrou o que procurava?","feedbackDesc":"Considere deixar seu feedback e seu pedido. Atenderemos o mais rápido possível.","feedbackCta":"Deixe seu feedback"};
const a11y$4 = {"tocTitle":"Índice","close":"Fechar","languageSelector":"Seletor de idioma","switchTo":"Mudar para"};
const pt = {
  site: site$4,
  home: home$4,
  nav: nav$4,
  categories: categories$4,
  donation: donation$4,
  privacyReport: privacyReport$4,
  howItWorks: howItWorks$4,
  howToUse: howToUse$4,
  faq: faq$4,
  tools: tools$5,
  blog: blog$4,
  footer: footer$4,
  theme: theme$4,
  search: search$4,
  recentTools: recentTools$4,
  feedbackPage: feedbackPage$4,
  supportPage: supportPage$4,
  toolPage: toolPage$4,
  components: components$4,
  privacyPage: privacyPage$4,
  aboutPage: aboutPage$4,
  notFound: notFound$4,
  supportFab: supportFab$4,
  homepage: homepage$4,
  a11y: a11y$4,
};

const site$3 = {"title":"SLIT<span class=\"text-purple-500\">.IO</span> - Herramientas en línea rápidas y seguras","plainTitle":"SLIT.IO - Herramientas en línea rápidas y seguras","description":"Tu colección de utilidades que se ejecutan directamente en tu navegador. Rápidas, seguras y privadas.","lang":"es-ES","allTools":"Todas las herramientas"};
const home$3 = {"searchPlaceholder":"Buscar herramientas (ej., PDF, imagen, conversor)...","noResults":"¡Ups! No se encontraron herramientas que coincidan con tu búsqueda."};
const nav$3 = {"feedback":"Opiniones","support":"Apoya el Proyecto","about":"Acerca de","privacy":"Privacidad","blog":"Blog","openMenu":"Abrir menú"};
const categories$3 = {"images":"Imágenes","files":"Archivos","text":"Texto","converters":"Conversores","media":"Medios","generators":"Generadores"};
const donation$3 = {"title":"Apoya con PIX","description":"Escanea el código QR a continuación con tu app bancaria. ¡Rápido, fácil y sin comisiones! (Disponible en Brasil)","orKey":"O usa la clave aleatoria:","international":"Apoyo Internacional","crypto":"Criptomonedas","copy":"Copiar","copied":"¡Copiado!","pixKeyLabel":"Clave Pix","qrCodeAlt":"Código QR de PIX","methods":{"paypal":"PayPal","stripe":"Tarjeta (Stripe)","kofi":"Invítame un café / Ko-fi","btc":"Bitcoin (BTC)","eth":"Ethereum (ETH)","usdt":"USDT (TRC20)"},"descriptions":{"paypal":"Rápido y seguro. Acepta saldo y tarjetas.","stripe":"Dona con tarjeta de crédito/débito.","kofi":"Invita un café al desarrollador.","crypto":"Privacidad total y sin intermediarios."}};
const privacyReport$3 = {"title":"Privacidad Verificada","badge":"100% Local","description":"Ningún dato sale de tu navegador. El procesamiento ocurre completamente en tu dispositivo usando Web Crypto API, WebAssembly y otras tecnologías modernas de vanguardia."};
const howItWorks$3 = {"title":"¿Cómo funciona?","background-remover":"Usa el modelo de IA 'RMBG' ejecutándose localmente en tu navegador a través de la librería ONNX Runtime Web. El procesamiento de imágenes ocurre en tu CPU/GPU sin enviar nada a servidores externos.","file-decompressor":"Usa las librerías JSZip y js-untar para leer la estructura binaria de archivos comprimidos directamente en la memoria del navegador, permitiendo la extracción individual de archivos.","media-compressor":"Emplea FFmpeg compilado para WebAssembly (WASM). Esto lleva el poder de la herramienta de procesamiento de video más usada del mundo a tu navegador.","file-encryptor":"Usa la Web Crypto API nativa del navegador con el algoritmo AES-256-GCM de 256 bits. La contraseña se deriva usando PBKDF2 con 100.000 iteraciones de SHA-256.","hash-generator":"Utiliza la función 'subtle.digest' de la Web Crypto API para calcular el hash SHA-256 de textos o archivos de forma instantánea y segura.","file-compressor":"Usa la librería JSZip para crear un nuevo archivo comprimido en memoria, empaquetando los archivos seleccionados con el nivel máximo de compresión DEFLATE.","word-counter":"Aplica expresiones regulares y lógica de procesamiento de cadenas de JavaScript para analizar el texto y calcular estadísticas detalladas en tiempo real.","file-converter":"Combina la Canvas API para imágenes y PDF.js para documentos, permitiendo la conversión de formatos visuales sin depender de procesamiento en la nube.","image-resizer":"Usa la Canvas API del navegador para redibujar la imagen en las nuevas dimensiones especificadas, aplicando algoritmos de interpolación para mantener la calidad.","json-formatter":"Usa los métodos nativos JSON.parse y JSON.stringify con indentación personalizada para validar y organizar estructuras de datos JSON instantáneamente.","qr-generator":"Emplea algoritmos de generación de puntos matriciales para convertir cadenas en patrones visuales de código QR, renderizando el resultado en un canvas para descarga.","exif-extractor":"Usa la librería exifr para leer buffers binarios de imágenes y extraer metadatos ocultos como coordenadas GPS, modelo de cámara y ajustes de exposición."};
const howToUse$3 = {"background-remover":["Haz clic en 'Seleccionar Imagen' o arrastra y suelta una foto","Espera unos segundos mientras la IA procesa tu imagen","Descarga el resultado con fondo transparente"],"file-decompressor":["Haz clic en 'Seleccionar Archivo' o arrastra y suelta un archivo .zip o .tar","Explora el contenido del archivo comprimido","Descarga archivos individuales o extrae todos"],"media-compressor":["Selecciona un archivo de imagen o video","Ajusta el control deslizante de calidad si es necesario","Haz clic en 'Comprimir' y descarga el archivo optimizado"],"file-encryptor":["Selecciona un archivo e ingresa una contraseña segura","Elige entre el modo de cifrado o descifrado","Descarga el archivo cifrado/descifrado de forma segura"],"hash-generator":["Ingresa texto o selecciona un archivo para generar el hash","El hash SHA-256 se genera instantáneamente","Copia el hash o compáralo con otro valor"],"file-compressor":["Selecciona uno o más archivos para comprimir","Elige entre el formato ZIP o TAR","Descarga el archivo comprimido"],"word-counter":["Pega o escribe tu texto en el área de entrada","Consulta las estadísticas en tiempo real (palabras, caracteres, oraciones)","Copia los resultados o limpia para empezar de nuevo"],"file-converter":["Selecciona un archivo para convertir","Elige el formato de salida","Descarga el archivo convertido"],"image-resizer":["Selecciona una imagen para redimensionar","Ingresa el ancho y alto deseados","Descarga la imagen redimensionada"],"json-formatter":["Pega tus datos JSON en el editor","Haz clic en 'Formatear' para embellecer o 'Minimizar' para comprimir","Copia el resultado a tu portapapeles"],"qr-generator":["Ingresa una URL, texto o credenciales de Wi-Fi","El código QR se genera instantáneamente","Descarga el código QR como imagen PNG"],"exif-extractor":["Selecciona una foto (JPEG, HEIC, etc.)","Consulta las coordenadas GPS, ajustes de cámara y más","Opcionalmente consulta la ubicación en Google Maps"],"password-generator":["Configura la longitud de contraseña deseada","Elige qué tipos de caracteres incluir","Haz clic en 'Generar' y copia tu contraseña segura"],"base64-tool":["Ingresa tu texto o pega una cadena Base64","Elige entre el modo Codificar o Decodificar","Copia el resultado a tu portapapeles"],"uuid-generator":["Establece la cantidad de UUID a generar","Elige la opción en mayúsculas o minúsculas","Haz clic en 'Generar' y copia los UUID individuales o todos"],"timestamp-converter":["Consulta el timestamp Unix actual en tiempo real","Ingresa un timestamp para convertir a fecha","O elige una fecha para obtener su timestamp Unix"],"lorem-generator":["Establece la cantidad de palabras a generar","Activa la opción 'Empezar con Lorem ipsum'","Haz clic en 'Generar' y copia el texto de prueba"],"case-converter":["Pega o escribe tu texto en el área de entrada","Selecciona el estilo de caso deseado de las opciones","Copia el resultado convertido"],"color-picker":["Usa el selector de color para elegir un color","Consulta los valores HEX, RGB e HSL instantáneamente","Copia cualquier formato con un clic"],"markdown-preview":["Escribe tu Markdown en el lado izquierdo","Consulta la vista previa renderizada en tiempo real a la derecha","Soporta encabezados, negrita, cursiva, código y enlaces"]};
const faq$3 = {"q1":"¿Es seguro usar SLIT.IO?","a1":"Sí, es 100% seguro. Todos los archivos y datos se procesan localmente en tu navegador. Nada se envía a nuestros servidores.","q2":"¿Tengo que pagar para usarlo?","a2":"No, todas las herramientas son gratuitas y sin anuncios. El proyecto se mantiene con donaciones de la comunidad.","q3":"¿Funciona sin conexión?","a3":"¡Sí! Gracias a la tecnología PWA, después del primer acceso, la mayoría de las herramientas funcionan incluso sin conexión a internet."};
const tools$4 = /* #__PURE__ */ JSON.parse("{\"background-remover\":{\"title\":\"Removedor de Fondo de Imagen Gratis en Línea - 100% Automático\",\"description\":\"Elimina el fondo de tus fotos al instante con IA. Alta calidad, gratis y sin registro. El procesamiento se realiza al 100% en tu navegador.\",\"icon\":\"🖼️\",\"features\":[\"Procesamiento local con IA (ONNX Runtime)\",\"Mantiene la resolución original de la imagen\",\"Privacidad total: tus fotos no salen de tu PC\",\"Exportación en PNG transparente\"],\"faq\":[{\"q\":\"¿El Removedor de Fondo es gratis?\",\"a\":\"Sí, SLIT.IO ofrece eliminación de fondo completamente gratis e ilimitada, sin costos ocultos ni marcas de agua.\"},{\"q\":\"¿Mis fotos se envían a algún servidor?\",\"a\":\"No. A diferencia de otros sitios, nuestra IA se ejecuta directamente en tu navegador. Tus imágenes nunca salen de tu dispositivo.\"},{\"q\":\"¿Hay un límite de tamaño de imagen?\",\"a\":\"No imponemos límites estrictos, pero el rendimiento depende de tu hardware ya que el procesamiento es local.\"}]},\"file-decompressor\":{\"title\":\"Extractor de Archivos ZIP y TAR Gratis en Línea\",\"description\":\"Extrae archivos ZIP y TAR directamente en tu navegador de forma segura. Descomprime archivos en línea sin instalación de software, garantizando 100% de privacidad.\",\"icon\":\"📦\",\"features\":[\"Soporte para formatos .zip y .tar\",\"Extracción individual de archivos\",\"Procesamiento 100% local (sin carga)\",\"Vista previa del contenido del paquete\"],\"faq\":[{\"q\":\"¿Puedo extraer archivos grandes?\",\"a\":\"Sí, siempre que tu navegador tenga memoria disponible. SLIT.IO procesa todo localmente, por lo que no hay límites de carga.\"},{\"q\":\"¿El sitio soporta archivos con contraseña?\",\"a\":\"Actualmente soportamos extracción estándar de ZIP y TAR. El soporte de contraseñas está en nuestra hoja de ruta.\"}]},\"media-compressor\":{\"title\":\"Compresor de Video e Imagen en Línea - Sin Pérdida de Calidad\",\"description\":\"Reduce el tamaño de videos MP4 e imágenes PNG/JPG/WEBP manteniendo alta calidad. Compresor de medios en línea gratuito enfocado en la privacidad.\",\"icon\":\"🗜️\",\"features\":[\"Compresión de video vía FFmpeg WASM\",\"Ajuste de calidad personalizado\",\"Privacidad total: procesamiento local de medios\",\"Soporte para MP4, WebM, PNG, JPG y WEBP\"],\"faq\":[{\"q\":\"¿La calidad del video baja significativamente?\",\"a\":\"Tienes control total sobre el nivel de calidad. Nuestra herramienta busca el mejor equilibrio entre tamaño y claridad.\"},{\"q\":\"¿Cuánto tiempo tarda la compresión?\",\"a\":\"Depende del poder de procesamiento de tu dispositivo, ya que usamos el hardware local para garantizar tu privacidad.\"}]},\"file-encryptor\":{\"title\":\"Cifrado de Archivos AES-256 Seguro en Línea\",\"description\":\"Protege tus archivos con cifrado AES-256 bits directamente en el navegador. Cifra y descifra archivos localmente con una contraseña de forma segura.\",\"icon\":\"🔒\",\"features\":[\"Algoritmo AES-GCM de 256 bits\",\"Derivación segura de claves (PBKDF2)\",\"Procesamiento local vía Web Crypto API\",\"Funciona completamente offline después de cargar\"],\"faq\":[{\"q\":\"¿SLIT.IO almacena mi contraseña?\",\"a\":\"Nunca. Tu contraseña y archivos nunca salen de tu computadora. Si olvidas tu contraseña, no podemos recuperar tus datos.\"},{\"q\":\"¿Es seguro para archivos sensibles?\",\"a\":\"Sí, porque no 'envías' nada. El cifrado ocurre en tu navegador. Es como usar software local, pero sin instalar nada.\"}]},\"hash-generator\":{\"title\":\"Generador de Hash SHA-256 Seguro en Línea\",\"description\":\"Genera hashes SHA-256 para cualquier texto o archivo. Verifica la integridad de archivos en línea de forma gratuita con procesamiento 100% local.\",\"icon\":\"🔢\",\"features\":[\"Hashes instantáneos para textos y archivos\",\"Comparación de hashes integrada\",\"Privacidad total vía Web Crypto API\",\"Interfaz limpia y fácil de usar\"],\"faq\":[{\"q\":\"¿Qué es un hash SHA-256?\",\"a\":\"Es una firma digital única para tus datos. Si un solo bit cambia en el archivo, el hash será completamente diferente.\"},{\"q\":\"¿Puedo generar hashes para archivos grandes?\",\"a\":\"Sí, nuestra herramienta procesa archivos en bloques localmente, permitiéndote verificar archivos de varios GB de forma segura.\"}]},\"file-compressor\":{\"title\":\"Compressor de Archivos ZIP Gratis en Línea\",\"description\":\"Crea archivos ZIP a partir de múltiples archivos de forma fácil y segura. Comprime archivos en línea sin enviar tus datos a la nube.\",\"icon\":\"📁\",\"features\":[\"Creación de paquetes ZIP en tiempo real\",\"Compresión DEFLATE de alta eficiencia\",\"Sin límites en el número de archivos\",\"Privacidad total: procesamiento local de archivos\"],\"faq\":[{\"q\":\"¿Hay un límite de archivos para ZIP?\",\"a\":\"No imponemos límites. El único límite es la memoria y capacidad de procesamiento de tu dispositivo.\"}]},\"word-counter\":{\"title\":\"Contador de Palabras y Caracteres Gratis en Línea\",\"description\":\"Cuenta palabras, caracteres, oraciones y párrafos en tiempo real. Analiza el tiempo de lectura y locución de tu texto de forma gratuita.\",\"icon\":\"📝\",\"features\":[\"Conteo en tiempo real\",\"Estimación de tiempo de lectura y locución\",\"Estadísticas detalladas por párrafo\",\"Procesamiento local instantáneo\"],\"faq\":[{\"q\":\"¿Se guarda mi texto?\",\"a\":\"No. Todo el procesamiento de texto ocurre en la memoria de tu navegador y se descarta en cuanto cierras la página.\"}]},\"file-converter\":{\"title\":\"Convertidor de Archivos Gratis en Línea - Imagen, PDF y JSON\",\"description\":\"Convierte imágenes, PDFs, JSON y CSV directamente en tu navegador. Convertidor de archivos seguro y rápido sin carga a la nube.\",\"icon\":\"🔄\",\"features\":[\"Conversión entre formatos de imagen (PNG, JPG, WEBP)\",\"Extracción de páginas de PDF a imágenes\",\"Convertidor de JSON a CSV y viceversa\",\"Procesamiento local vía Canvas y PDF.js\"],\"faq\":[{\"q\":\"¿Puedo convertir PDF a Word?\",\"a\":\"Actualmente nos enfocamos en conversiones visuales y de datos. ¡Más formatos llegarán pronto!\"}]},\"image-resizer\":{\"title\":\"Redimensionador de Imágenes Gratis en Línea\",\"description\":\"Cambia las dimensiones de tus imágenes sin perder calidad. Redimensiona fotos en línea de forma segura y rápida con procesamiento local.\",\"icon\":\"📏\",\"features\":[\"Redimensionar por ancho y alto\",\"Mantener la proporción de aspecto original\",\"Procesamiento vía Canvas API\",\"Privacidad garantizada: tus fotos no salen de tu PC\"],\"faq\":[{\"q\":\"¿La imagen pierde calidad al redimensionar?\",\"a\":\"Usamos algoritmos de interpolación del navegador para asegurar que la imagen se mantenga nítida en las nuevas dimensiones.\"}]},\"json-formatter\":{\"title\":\"Formateador y Validador de JSON en Línea\",\"description\":\"Valida y formatea tu código JSON instantáneamente. Herramienta gratuita en línea para desarrolladores enfocada en velocidad y privacidad.\",\"icon\":\"{}\",\"features\":[\"Embellished instantáneo\",\"Minimización de JSON\",\"Validación de sintaxis en tiempo real\",\"Procesamiento local seguro\"],\"faq\":[{\"q\":\"¿Es seguro pegar datos de producción aquí?\",\"a\":\"Sí. A diferencia de otros formateadores, SLIT.IO no envía tus datos a un servidor. El procesamiento es 100% en tu computadora.\"}]},\"qr-generator\":{\"title\":\"Generador de Código QR Gratis y Personalizable en Línea\",\"description\":\"Crea códigos QR para enlaces, texto o Wi-Fi. Genera tu código QR instantáneamente con total privacidad y sin rastreo.\",\"icon\":\"📱\",\"features\":[\"Generación instantánea de código QR\",\"Descarga en PNG de alta resolución\",\"Sin expiración: tus códigos duran para siempre\",\"Privacidad total: sin rastreo de datos\"],\"faq\":[{\"q\":\"¿Los códigos QR expiran?\",\"a\":\"No. Los códigos generados son estáticos y funcionarán para siempre, sin costos ni redirecciones.\"}]},\"exif-extractor\":{\"title\":\"Lector de Metadatos EXIF en Línea - Visualiza GPS de Fotos\",\"description\":\"Extrae información oculta de tus fotos como coordenadas GPS, modelo de cámara y fecha. Visualiza metadatos EXIF con total privacidad.\",\"icon\":\"ℹ️\",\"features\":[\"Consulta coordenadas GPS en mapas\",\"Datos técnicos de cámara (ISO, Enfoque, etc.)\",\"Privacidad total: lectura local de metadatos\",\"Soporte para JPEG, HEIC y más\"],\"faq\":[{\"q\":\"¿Cómo eliminar los metadatos?\",\"a\":\"Usando nuestro Compresor de Medios, los metadatos sensibles se eliminan automáticamente para tu protección.\"}]},\"password-generator\":{\"title\":\"Generador de Contraseñas Gratis en Línea - Fuerte y Seguro\",\"description\":\"Genera contraseñas fuertes y aleatorias al instante. Controla la longitud, mayúsculas, minúsculas, números y símbolos. Todo generado en tu navegador.\",\"icon\":\"🔑\",\"features\":[\"Generación aleatoria criptográficamente segura\",\"Longitud personalizable (8-64 caracteres)\",\"Incluir/excluir mayúsculas, números, símbolos\",\"Indicador de fortaleza instantáneo\"],\"faq\":[{\"q\":\"¿Las contraseñas generadas son seguras?\",\"a\":\"Sí. Las contraseñas se generan usando crypto.getRandomValues(), que utiliza la fuente criptográfica aleatoria del sistema operativo.\"}]},\"base64-tool\":{\"title\":\"Codificador y Decodificador de Base64 Gratis en Línea\",\"description\":\"Codifica texto a Base64 o decodifica Base64 a texto instantáneamente. Soporte completo de Unicode incluyendo emojis. Todo el procesamiento se ejecuta localmente en tu navegador.\",\"icon\":\"🔐\",\"features\":[\"Codificar y decodificar Base64\",\"Soporte completo de Unicode incluyendo emojis\",\"Conversión instantánea\",\"Procesamiento 100% del lado del cliente\"],\"faq\":[{\"q\":\"¿Qué es Base64?\",\"a\":\"Base64 es un esquema de codificación que representa datos binarios como texto ASCII, comúnmente usado para incrustar datos en URLs y correos electrónicos.\"}]},\"uuid-generator\":{\"title\":\"Generador de UUID v4 Gratis en Línea\",\"description\":\"Genera UUID v4 (aleatorio) instantáneamente. Elige mayúsculas o minúsculas, genera múltiples UUID a la vez. Todo el procesamiento es local y privado.\",\"icon\":\"🆔\",\"features\":[\"Generar UUID v4 (aleatorio criptográfico)\",\"Opción de mayúsculas/minúsculas\",\"Generar hasta 100 UUID a la vez\",\"Copia con un clic al portapapeles\"],\"faq\":[{\"q\":\"¿Qué es un UUID?\",\"a\":\"Un UUID (Identificador Único Universal) es un identificador de 128 bits usado para identificar información de forma única en sistemas de computadoras.\"}]},\"timestamp-converter\":{\"title\":\"Convertidor de Timestamp Unix Gratis en Línea\",\"description\":\"Convierte entre timestamps Unix y fechas legibles para humanos instantáneamente. Timestamp actual en tiempo real. Todo el procesamiento es local.\",\"icon\":\"⏱️\",\"features\":[\"Timestamp Unix actual en tiempo real\",\"Conversión de timestamp a fecha\",\"Conversión de fecha a timestamp\",\"Resultados instantáneos, sin carga\"],\"faq\":[{\"q\":\"¿Qué es un timestamp Unix?\",\"a\":\"Un timestamp Unix es la cantidad de segundos transcurridos desde el 1 de enero de 1970 (UTC), también conocido como la época Unix.\"}]},\"lorem-generator\":{\"title\":\"Generador de Lorem Ipsum Gratis en Línea\",\"description\":\"Genera texto de prueba instantáneamente. Elige la cantidad de palabras. Perfecto para maquetas de diseño y pruebas de diseño.\",\"icon\":\"📄\",\"features\":[\"Cantidad de palabras personalizable (10-5000)\",\"Opción de empezar con 'Lorem ipsum'\",\"Generación instantánea\",\"Copia con un clic\"],\"faq\":[{\"q\":\"¿Qué es Lorem Ipsum?\",\"a\":\"Lorem Ipsum es un texto de prueba comúnmente utilizado en la industria del diseño y la impresión para demostrar la forma visual de un documento.\"}]},\"case-converter\":{\"title\":\"Convertidor de Texto en Línea Gratis\",\"description\":\"Convierte texto a MAYÚSCULAS, minúsculas, camelCase, snake_case, kebab-case, PascalCase y más. Conversión instantánea en tu navegador.\",\"icon\":\"🔤\",\"features\":[\"8 estilos de caso: lower, upper, title, sentence, camel, snake, kebab, pascal\",\"Conversión instantánea\",\"Copia con un clic\",\"Funciona con cualquier texto\"],\"faq\":[{\"q\":\"¿Qué es camelCase?\",\"a\":\"camelCase es una convención de nomenclatura donde cada palabra comienza con mayúscula excepto la primera palabra, como 'myVariableName'.\"}]},\"color-picker\":{\"title\":\"Selector de Color Gratis en Línea - HEX, RGB, HSL\",\"description\":\"Elige cualquier color y consulta instantáneamente sus valores HEX, RGB e HSL. Vista previa visual del color. Todo el procesamiento se ejecuta localmente en tu navegador.\",\"icon\":\"🎨\",\"features\":[\"Selector de color nativo\",\"Conversión HEX, RGB, HSL\",\"Vista previa del color en tiempo real\",\"Copia valores con un clic\"],\"faq\":[{\"q\":\"¿Qué es el color HEX?\",\"a\":\"El color HEX es un número hexadecimal de 6 dígitos que representa valores RGB, como #6b21a8 para morado.\"}]},\"markdown-preview\":{\"title\":\"Editor de Vista Previa de Markdown Gratis en Línea\",\"description\":\"Escribe Markdown a la izquierda, consulta la vista previa renderizada a la derecha. Soporta encabezados, negrita, cursiva, código, enlaces y listas. Todo en tu navegador.\",\"icon\":\"📑\",\"features\":[\"Vista previa en tiempo real\",\"Soporte de encabezados, negrita, cursiva, código\",\"Soporte de enlaces y listas\",\"Editor y vista previa lado a lado\"],\"faq\":[{\"q\":\"¿Qué es Markdown?\",\"a\":\"Markdown es un lenguaje de marcado ligero utilizado para formatear texto plano, comúnmente usado para documentación, READMEs y foros.\"}]},\"jwt-decoder\":{\"title\":\"Decodificador JWT\",\"description\":\"Decodifica e inspecciona tokens JWT al instante en tu navegador. Visualiza encabezado, payload y firma.\",\"icon\":\"🔑\",\"features\":[\"Decodifica tokens JWT al instante\",\"Muestra encabezado, payload y firma\",\"Formatea fechas automáticamente\",\"100% lado del cliente\"],\"faq\":[{\"q\":\"¿Qué es un JWT?\",\"a\":\"JSON Web Token es un medio compacto y URL-safe de representar declaraciones entre dos partes.\"},{\"q\":\"¿Se envían mis datos a un servidor?\",\"a\":\"No. Todo se decodifica localmente en tu navegador.\"}]},\"regex-tester\":{\"title\":\"Probador de Regex\",\"description\":\"Prueba expresiones regulares al instante con coincidencia y resaltado en vivo.\",\"icon\":\"🔍\",\"features\":[\"Coincidencia en vivo con resaltado\",\"Soporta flags g, i, m, s\",\"Muestra grupos e índices\",\"Muestra de errores para patrones inválidos\"],\"faq\":[{\"q\":\"¿Qué sintaxe regex se soporta?\",\"a\":\"Sintaxe regex completa de JavaScript incluyendo grupos de captura.\"},{\"q\":\"¿Se resaltan las coincidencias?\",\"a\":\"Sí, todas las coincidencias se resaltan en amarillo en el texto de prueba.\"}]},\"text-diff\":{\"title\":\"Comparador de Diferencias\",\"description\":\"Compara dos textos lado a lado con diferencias codificadas por colores.\",\"icon\":\"📊\",\"features\":[\"Comparación lado a lado\",\"Adiciones y eliminaciones codificadas por colores\",\"Opción de formato JSON\",\"Intercambia paneles con un clic\"],\"faq\":[{\"q\":\"¿Cómo funciona el algoritmo?\",\"a\":\"Usa el algoritmo LCS para encontrar la edición mínima.\"},{\"q\":\"¿Puedo comparar JSON?\",\"a\":\"Sí, usa el botón Formatear antes de comparar.\"}]}}");
const blog$3 = {"title":"Blog","description":"Artículos sobre privacidad, procesamiento del lado del cliente y herramientas de desarrollo web.","backToList":"Volver a todos los artículos","readMore":"Leer más","minRead":"min de lectura","minutesShort":"min"};
const footer$3 = {"rights":"Todos los derechos reservados.","navigation":"Navegación","community":"Comunidad","supportTitle":"Apóyanos","supportText":"¿Te gusta SLIT.IO? ¡Considera apoyar el proyecto!","tools":"Herramientas","feedback":"Opiniones","about":"Acerca de","privacy":"Privacidad"};
const theme$3 = {"toggle":"Cambiar tema"};
const search$3 = {"clear":"Limpiar búsqueda","noResultsFeedback":"¿No encontraste una herramienta? ¡Sugiere una!","suggestTool":"Sugerir una herramienta"};
const recentTools$3 = {"title":"Usadas Recientemente"};
const feedbackPage$3 = {"title":"Deja tu Opinión","description":"Tu opinión es muy importante para nosotros. Usa el formulario a continuación para sugerir nuevas herramientas, reportar problemas o simplemente contarnos tu herramienta favorita.","thanks":"¡Agradecemos tu tiempo y contribución!","sendAnother":"Enviar otra"};
const supportPage$3 = {"title":"Apoya a SLIT.IO","description":"SLIT.IO es un proyecto independiente, mantenido con el objetivo de proporcionar herramientas útiles, gratuitas y respetuosas de la privacidad. Si encuentras este sitio útil, por favor considera hacer una pequeña contribución. ¡Tu ayuda es esencial para cubrir los costos de mantenimiento y el desarrollo de nuevas funcionalidades!"};
const toolPage$3 = {"faq":"Preguntas Frecuentes","related":"Herramientas Relacionadas","howToUse":"Cómo Usar","whyChoose":"Por Qué Elegir SLIT.IO","step1":"Paso 1","step2":"Paso 2","step3":"Paso 3","whyLocal":"Procesamiento 100% Local","whyLocalDesc":"Tus archivos nunca salen de tu navegador. Todo se procesa localmente usando JavaScript y WebAssembly.","whyFree":"Completamente Gratis","whyFreeDesc":"Sin costos ocultos, sin marcas de agua, sin registro requerido. Todas las herramientas son 100% gratuitas.","whyPrivacy":"La Privacidad Primero","whyPrivacyDesc":"Sin recolección de datos, sin cookies de rastreo, sin procesamiento del lado del servidor. Tu privacidad está garantizada.","supportCta":"¿Te gustó esta herramienta? Considera apoyar el proyecto para mantenerla gratuita y sin anuncios.","supportButton":"Apoya el Proyecto"};
const components$3 = /* #__PURE__ */ JSON.parse("{\"jsonFormatter\":{\"placeholder\":\"Pega tu JSON aquí...\",\"format\":\"Formatear JSON\",\"minify\":\"Minimizar JSON\",\"validate\":\"Validar JSON\",\"invalid\":\"¡JSON inválido!\",\"valid\":\"¡JSON válido!\",\"clear\":\"Limpiar\",\"copy\":\"Copiar\",\"copied\":\"¡Copiado!\"},\"qrGenerator\":{\"placeholder\":\"Ingresa URL o texto para el Código QR...\",\"download\":\"Descargar Código QR\",\"error\":\"Error al generar el Código QR\",\"preview\":\"Vista Previa del Código QR\"},\"exifExtractor\":{\"selectImage\":\"Seleccionar Foto\",\"noExif\":\"No se encontraron metadatos EXIF en esta imagen.\",\"basicInfo\":\"Información Básica\",\"cameraSettings\":\"Ajustes de Cámara\",\"location\":\"Ubicación\",\"make\":\"Fabricante\",\"model\":\"Modelo\",\"software\":\"Software\",\"dateTime\":\"Fecha/Hora\",\"exposure\":\"Exposición\",\"aperture\":\"Apertura\",\"iso\":\"ISO\",\"focalLength\":\"Distancia Focal\",\"gps\":\"Coordenadas GPS\",\"readingMetadata\":\"Leyendo metadatos...\",\"viewOnMaps\":\"Ver en Google Maps\",\"noGps\":\"No se encontraron coordenadas GPS\",\"altPreview\":\"Vista previa de la foto\",\"errorParsing\":\"Error al procesar datos EXIF\",\"showAllTags\":\"Mostrar todas las etiquetas\",\"hideAllTags\":\"Ocultar etiquetas\"},\"loading\":{\"message\":\"Cargando herramienta...\",\"error\":\"Error: No se pudo encontrar la herramienta con ID \\\"{id}\\\" o no está implementada.\",\"fallbackError\":\"Algo salió mal al cargar esta herramienta. Por favor, intenta recargar la página.\",\"genericPhrases\":[\"Un momento, la magia está sucediendo...\",\"Procesando tus archivos...\",\"¡Casi listo! Tomando un café mientras procesamos...\",\"Trabajando duro para que todo quede perfecto.\",\"Solo un momento...\",\"¡Estamos dando lo mejor de nosotros!\",\"Contando píxeles... ¡hay muchos!\",\"Comprimiendo, cifrando, convirtiendo... ¡uf!\",\"Tus archivos están en buenas manos.\"]},\"fileCompressor\":{\"selectFiles\":\"Seleccionar Archivos\",\"filesSelected\":\"archivo(s) seleccionado(s)\",\"compressButton\":\"Comprimir\",\"compressing\":\"Comprimiendo archivos...\",\"selectedFilesTitle\":\"Archivos Seleccionados:\",\"compressedFileReadyTitle\":\"¡Archivo Comprimido Listo!\",\"download\":\"Descargar\",\"downloadNameZip\":\"archivos.zip\",\"downloadNameTar\":\"archivos.tar\",\"errorNoFiles\":\"Por favor, selecciona al menos un archivo para comprimir.\",\"dragAndDrop\":\"Arrastra y suelta archivos aquí\",\"clear\":\"Limpiar\",\"outputFormat\":\"Formato de Salida\",\"errorCompressing\":\"Ocurrió un error al comprimir los archivos:\"},\"mediaCompressor\":{\"selectImage\":\"Seleccionar Imagen o Video\",\"quality\":\"Calidad\",\"compressButton\":\"Comprimir Imagen\",\"compressVideoButton\":\"Comprimir Video\",\"processing\":\"Comprimiendo medios...\",\"original\":\"Original\",\"compressed\":\"Comprimido\",\"reduction\":\"reducción\",\"waiting\":\"Esperando compresión...\",\"errorInvalidFile\":\"Por favor, selecciona un archivo de imagen válido (JPEG, PNG, WEBP) o de video (MP4, WebM, OGG).\",\"errorCanvas\":\"No se pudo obtener el contexto del canvas.\",\"dragAndDrop\":\"Arrastra y suelta una imagen o video aquí\",\"selectAnother\":\"Seleccionar otro archivo\",\"downloadPrefix\":\"comprimido\",\"download\":\"Descargar\",\"errorWorker\":\"Error al cargar el procesador de medios. Por favor, inténtalo de nuevo.\",\"errorLoadFFmpeg\":\"Error al cargar el procesador de video. Por favor, inténtalo de nuevo.\",\"errorCompressVideo\":\"Error al comprimir el video. Por favor, inténtalo de nuevo.\",\"estimated\":\"Estimado\"},\"fileConverter\":{\"selectFile\":\"Seleccionar Archivo\",\"convertTo\":\"Convertir a:\",\"convert\":\"Convertir\",\"converting\":\"Convirtiendo archivo...\",\"download\":\"Descargar\",\"original\":\"Original\",\"converted\":\"Convertido\",\"waiting\":\"Esperando conversión...\",\"errorInvalidFile\":\"Por favor, selecciona un archivo válido (imagen, PDF, JSON, CSV).\",\"errorCanvas\":\"No se pudo obtener el contexto del canvas.\",\"errorConversionFailed\":\"La conversión falló. Por favor, inténtalo de nuevo.\",\"errorConversion\":\"Error durante la conversión:\",\"errorInvalidJson\":\"JSON inválido o vacío. Asegúrate de que sea un arreglo de objetos.\",\"errorParsingJson\":\"Error al analizar el JSON. Revisa la sintaxis.\",\"errorInvalidCsv\":\"CSV inválido o vacío. Asegúrate de que tenga encabezados y datos.\",\"errorParsingCsv\":\"Error al analizar el CSV. Revisa la sintaxis.\",\"noPreview\":\"Sin vista previa\"},\"fileEncryptor\":{\"encrypt\":\"Cifrar Archivo\",\"decrypt\":\"Descifrar Archivo\",\"passwordPlaceholder\":\"Ingresa tu contraseña secreta\",\"processing\":\"Procesando...\",\"encryptButton\":\"Cifrar Archivo\",\"decryptButton\":\"Descifrar Archivo\",\"result\":\"Resultado:\",\"errorFillFile\":\"Por favor, selecciona un archivo e ingresa la contraseña.\",\"errorFillEncryptedFile\":\"Por favor, selecciona un archivo cifrado e ingresa la contraseña.\",\"errorDecrypt\":\"Error al descifrar. Revisa la contraseña o el archivo cifrado.\",\"errorEncrypt\":\"Error al cifrar. Por favor, inténtalo de nuevo.\",\"errorCryptoNotAvailable\":\"Las funcionalidades criptográficas no están disponibles en este navegador o contexto. Asegúrate de usar un navegador moderno sobre HTTPS.\",\"dragAndDrop\":\"Arrastra y suelta un archivo aquí\",\"selectFile\":\"Seleccionar Archivo\",\"download\":\"Descargar\",\"passwordStrength\":\"Fortaleza de Contraseña\",\"strengthWeak\":\"Débil\",\"strengthMedium\":\"Media\",\"strengthStrong\":\"Fuerte\",\"strengthVeryStrong\":\"Muy Fuerte\"},\"passwordGenerator\":{\"placeholder\":\"Haz clic en 'Generar' para crear una contraseña\",\"generate\":\"Generar Contraseña\",\"length\":\"Longitud\",\"uppercase\":\"Mayúsculas (A-Z)\",\"lowercase\":\"Minúsculas (a-z)\",\"numbers\":\"Números (0-9)\",\"symbols\":\"Símbolos (!@#$...)\",\"copied\":\"¡Copiado!\",\"outputLabel\":\"Contraseña generada\",\"noCharset\":\"Selecciona al menos un tipo de carácter\",\"strength\":{\"weak\":\"Débil\",\"medium\":\"Media\",\"strong\":\"Fuerte\"}},\"base64\":{\"encode\":\"Codificar\",\"decode\":\"Decodificar\",\"inputLabel\":\"Texto de entrada\",\"inputPlaceholder\":\"Ingresa texto para codificar...\",\"inputPlaceholderDecode\":\"Ingresa cadena Base64 para decodificar...\",\"encodeButton\":\"Codificar a Base64\",\"decodeButton\":\"Decodificar de Base64\",\"result\":\"Resultado\",\"copy\":\"Copiar\",\"copied\":\"¡Copiado!\",\"error\":\"Entrada inválida. Por favor, revisa tu texto.\"},\"uuid\":{\"count\":\"Cantidad\",\"uppercase\":\"Mayúsculas\",\"generate\":\"Generar\",\"copyAll\":\"Copiar Todos\",\"copied\":\"¡Copiado!\",\"copiedAll\":\"¡Todos los UUID copiados!\"},\"timestamp\":{\"current\":\"Timestamp Unix Actual\",\"tsToDate\":\"Timestamp → Fecha\",\"tsPlaceholder\":\"Ingresa timestamp Unix...\",\"dateToTs\":\"Fecha → Timestamp\",\"invalidTimestamp\":\"Timestamp inválido\",\"invalidDate\":\"Fecha inválida\",\"copied\":\"¡Copiado!\"},\"lorem\":{\"wordCount\":\"Cantidad de palabras\",\"startLorem\":\"Empezar con 'Lorem ipsum'\",\"generate\":\"Generar\",\"copy\":\"Copiar\",\"copied\":\"¡Copiado!\",\"charCount\":\"Caracteres\"},\"caseConverter\":{\"inputLabel\":\"Texto de entrada\",\"placeholder\":\"Ingresa texto para convertir...\",\"result\":\"Resultado\",\"copy\":\"Copiar\",\"copied\":\"¡Copiado!\",\"cases\":{\"lowercase\":\"minúsculas\",\"uppercase\":\"MAYÚSCULAS\",\"titlecase\":\"Título En Mayúsculas\",\"sentencecase\":\"Primera en mayúscula\",\"camelcase\":\"camelCase\",\"snakecase\":\"snake_case\",\"kebabcase\":\"kebab-case\",\"pascalcase\":\"PascalCase\"}},\"colorPicker\":{\"pickerLabel\":\"Selector de color\",\"preview\":\"Vista Previa del Color\",\"copied\":\"¡Copiado!\"},\"markdown\":{\"input\":\"Markdown\",\"preview\":\"Vista Previa\"},\"hashGenerator\":{\"placeholder\":\"Ingresa texto para generar hash SHA-256...\",\"generating\":\"Generando...\",\"generateButton\":\"Generar Hash\",\"generatedHash\":\"Hash SHA-256 Generado:\",\"verifyOptional\":\"Verificar Hash (Opcional):\",\"verifyPlaceholder\":\"Pega un hash para comparar...\",\"match\":\"✅ ¡Los hashes coinciden!\",\"noMatch\":\"❌ ¡Los hashes NO coinciden!\",\"errorGeneratingHash\":\"Error al generar el hash.\",\"errorCryptoNotAvailable\":\"Las funcionalidades criptográficas no están disponibles en este navegador o contexto. Asegúrate de usar un navegador moderno sobre HTTPS.\",\"clear\":\"Limpiar\",\"copy\":\"Copiar\",\"copied\":\"¡Copiado!\"},\"backgroundRemover\":{\"selectImage\":\"Seleccionar Imagen\",\"processing\":\"Procesando...\",\"original\":\"Original\",\"result\":\"Resultado\",\"waiting\":\"Esperando imagen...\",\"resultHere\":\"El resultado aparecerá aquí.\",\"download\":\"Descargar\",\"errorProcessing\":\"Error: El procesamiento de imagen no devolvió un resultado válido.\",\"dragAndDrop\":\"Arrastra y suelta una imagen aquí\",\"selectAnother\":\"Seleccionar otra imagen\",\"errorInvalidFile\":\"Por favor, selecciona un archivo de imagen válido.\",\"altResult\":\"Imagen con fondo eliminado\",\"downloadName\":\"sin-fondo\",\"loadingPhrases\":[\"Espera, la magia está sucediendo...\",\"¡Estamos eliminando el fondo, píxel a píxel!\",\"¡Casi listo! Tomando un café mientras procesamos...\",\"No te preocupes, ¡no eliminaremos tu buen ánimo!\",\"Contando los píxeles... ¡son muchos!\",\"Procesando tu imagen más rápido que un rayo (casi)!\",\"Preparando la imagen para tu próximo gran proyecto.\",\"Un momento, le estamos dando un cambio de look a tu foto.\",\"¡Tu está a punto de desaparecer!\",\"Estamos trabajando duro para que tu imagen quede perfecta.\"]},\"wordCounter\":{\"placeholder\":\"Pega tu texto aquí...\",\"words\":\"Palabras\",\"characters\":\"Caracteres\",\"sentences\":\"Oraciones\",\"paragraphs\":\"Párrafos\",\"readingTime\":\"Tiempo de Lectura\",\"speakingTime\":\"Tiempo de Locución\",\"minutes\":\"min\",\"seconds\":\"seg\",\"clear\":\"Limpiar\",\"copy\":\"Copiar\",\"copied\":\"¡Copiado!\"},\"fileDecompressor\":{\"readingArchive\":\"Leyendo archivo...\",\"selectArchive\":\"Seleccionar Archivo\",\"fileContents\":\"Contenido del Archivo:\",\"fileName\":\"Nombre del Archivo\",\"size\":\"Tamaño\",\"action\":\"Acción\",\"folder\":\"Carpeta\",\"download\":\"Descargar\",\"errorInvalidArchive\":\"Por favor, selecciona un archivo .zip o .tar válido.\",\"errorReadingArchive\":\"Ocurrió un error al leer el archivo. Puede estar corrupto o no ser un formato compatible.\",\"dragAndDrop\":\"Arrastra y suelta un archivo .zip o .tar aquí\",\"selectAnother\":\"Seleccionar otro archivo\"},\"imageResizer\":{\"selectImage\":\"Seleccionar Imagen\",\"dragAndDrop\":\"Arrastra y suelta una imagen aquí\",\"errorInvalidFile\":\"Por favor, selecciona un archivo de imagen válido.\",\"original\":\"Original\",\"resized\":\"Redimensionada\",\"waiting\":\"Esperando redimensionamiento...\",\"width\":\"Ancho\",\"height\":\"Alto\",\"resizeButton\":\"Redimensionar Imagen\",\"resizing\":\"Redimensionando imagen...\",\"download\":\"Descargar\",\"errorDimensions\":\"Por favor, ingresa un ancho y alto válidos.\",\"errorCanvas\":\"No se pudo obtener el contexto del canvas.\",\"errorLoadingImage\":\"Error al cargar la imagen.\",\"errorReadingFile\":\"Error al leer el archivo.\"},\"feedbackForm\":{\"nameLabel\":\"Nombre\",\"namePlaceholder\":\"Tu nombre (opcional)\",\"emailLabel\":\"Correo electrónico\",\"emailPlaceholder\":\"Tu correo electrónico (para contacto)\",\"messageLabel\":\"Mensaje\",\"messagePlaceholder\":\"Tu mensaje...\",\"submitButton\":\"Enviar Opinión\",\"sending\":\"Enviando...\",\"successMessage\":\"¡Opinión enviada con éxito! Gracias.\",\"errorMessage\":\"Error al enviar la opinión. Por favor, inténtalo de nuevo más tarde.\",\"successHeading\":\"¡Éxito!\"},\"jwt\":{\"placeholder\":\"Pega tu token JWT aquí...\",\"decodeButton\":\"Decodificar JWT\",\"paste\":\"Pegar del Portapapeles\",\"copied\":\"Copiado al portapapeles\",\"empty\":\"Por favor, ingresa un token JWT\",\"invalid\":\"Formato JWT inválido. Se esperan 3 partes separadas por puntos.\",\"decodeError\":\"Error al decodificar el token. Verifica el formato.\",\"copy\":\"Copiar\"},\"regex\":{\"pattern\":\"Patrón Regex\",\"patternPlaceholder\":\"ej. ^\\\\d{3}-\\\\d{4}$\",\"testString\":\"Texto de Prueba\",\"testPlaceholder\":\"Escribe el texto para probar contra el patrón...\",\"result\":\"Resultado de Coincidencia\",\"matchDetails\":\"Detalles de Coincidencia\",\"invalidPattern\":\"Patrón de expresión regular inválido\",\"copied\":\"Copiado al portapapeles\"},\"diff\":{\"left\":\"Original\",\"right\":\"Modificado\",\"leftPlaceholder\":\"Pega el texto original aquí...\",\"rightPlaceholder\":\"Pega el texto modificado aquí...\",\"compare\":\"Comparar\",\"swap\":\"Intercambiar\",\"clear\":\"Limpiar\",\"formatJson\":\"Formatear JSON\",\"formatted\":\"Texto formateado como JSON\",\"added\":\"añadidos\",\"removed\":\"eliminados\",\"unchanged\":\"sin cambios\"}}");
const privacyPage$3 = {"title":"Política de Privacidad","lastUpdated":"Última actualización: Julio 2026","intro":"SLIT.IO está construido sobre una base de privacidad. Esta política explica cómo manejamos tus datos — o más precisamente, cómo no lo hacemos.","section1Title":"1. Sin Recolección de Datos","section1":"SLIT.IO no recopila, almacena ni transmite ningún dato personal. Todas las herramientas procesan archivos y texto completamente dentro de tu navegador usando JavaScript del lado del cliente y WebAssembly. Ningún dato sale nunca de tu dispositivo.","section2Title":"2. Sin Procesamiento del Lado del Servidor","section2":"Cuando usas cualquier herramienta en SLIT.IO — ya sea comprimiendo una imagen, cifrando un archivo, contando palabras o eliminando un fondo — el procesamiento ocurre 100% localmente en tu navegador web. Tus archivos nunca se cargan en ningún servidor.","section3Title":"3. Analíticas","section3":"Usamos Vercel Web Analytics y Speed Insights, que recopilan métricas anónimas agregadas de visitas de páginas y rendimiento (como el tiempo de carga de la página). Estos datos son no personales y no pueden usarse para identificar usuarios individuales. No se establecen cookies para fines analíticos.","section4Title":"4. Cookies","section4":"SLIT.IO usa únicamente una entrada de almacenamiento local para recordar tu preferencia de tema (modo claro/oscuro). No se usan cookies de rastreo.","section5Title":"5. Servicios de Terceros","section5":"Algunas herramientas descargan modelos de procesamiento (como modelos ONNX para eliminación de fondos) de CDNs de terceras partes. Estas descargas son anónimas — no se envía información personal. Ningún otro servicio de terceros tiene acceso a tus datos.","section6Title":"6. Contacto","section6":"Si tienes preguntas sobre esta política de privacidad, puedes contactarnos a través del formulario de opiniones."};
const aboutPage$3 = {"title":"Acerca de SLIT.IO","description":"SLIT.IO es una colección abierta de utilidades web que se ejecutan completamente en tu navegador. Rápidas, seguras y privadas.","missionTitle":"Nuestra Misión","mission":"Proporcionar herramientas web potentes, gratuitas y respetuosas de la privacidad que cualquiera pueda usar sin instalar software ni crear cuentas.","howTitle":"Cómo Funciona","how":"Cada herramienta usa tecnologías web modernas — JavaScript, WebAssembly, Canvas y Web Crypto API — para procesar tus archivos directamente en tu navegador. Nada se envía nunca a un servidor.","openSourceTitle":"Código Abierto","openSource":"SLIT.IO es de código abierto. Puedes ver el código, reportar problemas o contribuir en GitHub.","github":"Ver en GitHub","feedbackTitle":"Ponte en Contacto","feedback":"¿Tienes una sugerencia, encontraste un bug o quieres colaborar? Nos encantaría saber de ti."};
const notFound$3 = {"title":"Página No Encontrada - SLIT.IO","description":"La página que buscas no existe.","heading":"404","message":"Página no encontrada.","backHome":"Volver al inicio"};
const supportFab$3 = {"openLabel":"Apoya el proyecto","title":"Apoya a SLIT.IO","description":"Ayuda a mantener el proyecto gratuito y sin anuncios.","kofi":"Invítame un café","pix":"Copiar clave PIX","paypal":"PayPal","viewAll":"Ver todas las opciones","copied":"¡Copiado!"};
const homepage$3 = {"openSource":"Código Abierto en GitHub","mitLicense":"Licencia MIT","clientSide":"100% del Lado del Cliente","whyTitle":"¿Por qué SLIT.IO?","ffmpegTitle":"FFmpeg en el Navegador","ffmpegDesc":"Compresión de video con FFmpeg compilado a WebAssembly. Procesa MP4, WebM y más sin subir nada.","aiTitle":"Eliminación de Fondo con IA","aiDesc":"Elimina fondos de imágenes usando modelos de IA ONNX Runtime que se ejecutan completamente en tu navegador. Sin servidor, sin subida.","zeroTitle":"Cero Recolección de Datos","zeroDesc":"Sin cuentas, sin rastreo, sin cookies. Todo se ejecuta localmente usando Web Crypto API y APIs modernas del navegador.","techTitle":"Stack Tecnológico Confiable","videoProcessing":"Procesamiento de video","aiInference":"Inferencia de IA","modernFramework":"Framework moderno","feedbackTitle":"No encontraste lo que buscabas?","feedbackDesc":"Considera dejar tu opinión y solicitud. Responderemos lo antes posible.","feedbackCta":"Deja tu opinión"};
const a11y$3 = {"tocTitle":"Tabla de contenidos","close":"Cerrar","languageSelector":"Selector de idioma","switchTo":"Cambiar a"};
const es = {
  site: site$3,
  home: home$3,
  nav: nav$3,
  categories: categories$3,
  donation: donation$3,
  privacyReport: privacyReport$3,
  howItWorks: howItWorks$3,
  howToUse: howToUse$3,
  faq: faq$3,
  tools: tools$4,
  blog: blog$3,
  footer: footer$3,
  theme: theme$3,
  search: search$3,
  recentTools: recentTools$3,
  feedbackPage: feedbackPage$3,
  supportPage: supportPage$3,
  toolPage: toolPage$3,
  components: components$3,
  privacyPage: privacyPage$3,
  aboutPage: aboutPage$3,
  notFound: notFound$3,
  supportFab: supportFab$3,
  homepage: homepage$3,
  a11y: a11y$3,
};

const site$2 = {"title":"SLIT<span class=\"text-purple-500\">.IO</span> - Outils en ligne rapides et sécurisés","plainTitle":"SLIT.IO - Outils en ligne rapides et sécurisés","description":"Votre collection de utilities qui s'exécutent directement dans votre navigateur. Rapide, sécurisé et privé.","lang":"fr-FR","allTools":"Tous les outils"};
const home$2 = {"searchPlaceholder":"Rechercher des outils (ex. : PDF, image, convertisseur)...","noResults":"Oups ! Aucun outil trouvé correspondant à votre recherche."};
const nav$2 = {"feedback":"Avis","support":"Soutenir le projet","about":"À propos","privacy":"Confidentialité","blog":"Blog","openMenu":"Ouvrir le menu"};
const categories$2 = {"images":"Images","files":"Fichiers","text":"Texte","converters":"Convertisseurs","media":"Média","generators":"Générateurs"};
const donation$2 = {"title":"Soutenir avec Pix","description":"Scannez le QR Code ci-dessous avec votre application bancaire. Rapide, facile et sans frais ! (Disponible au Brésil)","orKey":"Ou utilisez la clé aléatoire :","international":"Soutien international","crypto":"Cryptomonnaies","copy":"Copier","copied":"Copié !","pixKeyLabel":"Clé Pix","qrCodeAlt":"QR Code Pix","methods":{"paypal":"PayPal","stripe":"Carte (Stripe)","kofi":"Buy Me a Coffee / Ko-fi","btc":"Bitcoin (BTC)","eth":"Ethereum (ETH)","usdt":"USDT (TRC20)"},"descriptions":{"paypal":"Rapide et sécurisé. Accepte le solde et les cartes.","stripe":"Faites un don par carte de crédit/débit.","kofi":"Offrez un café au développeur.","crypto":"Confidentialité totale et sans intermédiaires."}};
const privacyReport$2 = {"title":"Confidentialité vérifiée","badge":"100 % local","description":"Aucune donnée ne quitte votre navigateur. Le traitement s'effectue entièrement sur votre appareil grâce à l'API Web Crypto, WebAssembly et d'autres technologies modernes de pointe."};
const howItWorks$2 = {"title":"Comment ça marche ?","background-remover":"Utilise le modèle d'IA 'RMBG' exécuté localement dans votre navigateur via la bibliothèque ONNX Runtime Web. Le traitement de l'image se fait sur votre CPU/GPU sans envoyer quoi que ce soit à des serveurs externes.","file-decompressor":"Utilise les bibliothèques JSZip et js-untar pour lire la structure binaire des fichiers compressés directement dans la mémoire du navigateur, permettant l'extraction individuelle des fichiers.","media-compressor":"Utilise FFmpeg compilé pour WebAssembly (WASM). Cela apporte la puissance de l'outil de traitement vidéo le plus utilisé au monde directement dans votre navigateur.","file-encryptor":"Utilise l'API Web Crypto native du navigateur avec l'algorithme AES-GCM 256 bits. Le mot de passe est dérivé via PBKDF2 avec 100 000 itérations de SHA-256.","hash-generator":"Utilise la fonction 'subtle.digest' de l'API Web Crypto pour calculer le hash SHA-256 de textes ou de fichiers instantanément et en toute sécurité.","file-compressor":"Utilise la bibliothèque JSZip pour créer un nouveau fichier compressé en mémoire, empaquetant les fichiers sélectionnés avec le niveau maximum de compression DEFLATE.","word-counter":"Applique des expressions régulières et une logique de traitement de chaînes JavaScript pour analyser le texte et calculer des statistiques détaillées en temps réel.","file-converter":"Combine l'API Canvas pour les images et PDF.js pour les documents, permettant la conversion de formats visuels sans dépendre du traitement dans le cloud.","image-resizer":"Utilise l'API Canvas du navigateur pour redessiner l'image aux nouvelles dimensions spécifiées, en appliquant des algorithmes d'interpolation pour maintenir la qualité.","json-formatter":"Utilise les méthodes natives JSON.parse et JSON.stringify avec une indentation personnalisée pour valider et organiser les structures de données JSON instantanément.","qr-generator":"Utilise des algorithmes de génération par matrice de points pour convertir des chaînes en motifs visuels de QR Code, rendant le résultat sur un canvas pour le téléchargement.","exif-extractor":"Utilise la bibliothèque exifr pour lire les buffers binaires des images et extraire les métadonnées cachées comme les coordonnées GPS, le modèle de l'appareil photo et les paramètres de exposition."};
const howToUse$2 = {"background-remover":["Cliquez sur 'Sélectionner une image' ou glissez-déposez une photo","Attendez quelques secondes pendant que l'IA traite votre image","Téléchargez le résultat avec un arrière-plan transparent"],"file-decompressor":["Cliquez sur 'Sélectionner une archive' ou glissez-déposez un fichier .zip ou .tar","Parcourez le contenu de l'archive","Téléchargez les fichiers individuellement ou extrayez-les tous"],"media-compressor":["Sélectionnez un fichier image ou vidéo","Ajustez le curseur de qualité si nécessaire","Cliquez sur 'Compresser' et téléchargez le fichier optimisé"],"file-encryptor":["Sélectionnez un fichier et entrez un mot de passe fort","Choisissez entre le mode chiffrement et déchiffrement","Téléchargez le fichier chiffré/déchiffré en toute sécurité"],"hash-generator":["Entrez du texte ou sélectionnez un fichier à hacher","Le hash SHA-256 est généré instantanément","Copiez le hash ou comparez-le avec une autre valeur"],"file-compressor":["Sélectionnez un ou plusieurs fichiers à compresser","Choisissez entre les formats ZIP et TAR","Téléchargez l'archive compressée"],"word-counter":["Collez ou saisissez votre texte dans la zone de saisie","Consultez les statistiques en temps réel (mots, caractères, phrases)","Copiez les résultats ou effacez pour recommencer"],"file-converter":["Sélectionnez un fichier à convertir","Choisissez le format de sortie","Téléchargez le fichier converti"],"image-resizer":["Sélectionnez une image à redimensionner","Entrez la largeur et la hauteur souhaitées","Téléchargez l'image redimensionnée"],"json-formatter":["Collez vos données JSON dans l'éditeur","Cliquez sur 'Formater' pour l'embellir ou 'Minifier' pour compresser","Copiez le résultat dans votre presse-papiers"],"qr-generator":["Entrez une URL, un texte ou des identifiants Wi-Fi","Le QR Code est généré instantanément","Téléchargez le QR Code en image PNG"],"exif-extractor":["Sélectionnez une photo (JPEG, HEIC, etc.)","Consultez les coordonnées GPS, les paramètres de l'appareil photo et plus","Consultez éventuellement l'emplacement sur Google Maps"],"password-generator":["Définissez la longueur souhaitée du mot de passe","Choisissez les types de caractères à inclure","Cliquez sur 'Générer' et copiez votre mot de passe sécurisé"],"base64-tool":["Entrez votre texte ou collez une chaîne Base64","Choisissez entre les modes Encodage ou Décodage","Copiez le résultat dans votre presse-papiers"],"uuid-generator":["Définissez la quantité de UUID à générer","Choisissez l'option majuscules ou minuscules","Cliquez sur 'Générer' et copiez les UUID individuellement ou tous"],"timestamp-converter":["Consultez le timestamp Unix en temps réel","Entrez un timestamp pour le convertir en date","Ou sélectionnez une date pour obtenir son timestamp Unix"],"lorem-generator":["Définissez le nombre de mots à générer","Activez l'option 'Commencer par Lorem ipsum'","Cliquez sur 'Générer' et copiez le texte de test"],"case-converter":["Collez ou saisissez votre texte dans la zone de saisie","Sélectionnez le style de casse souhaité dans les options","Copiez le résultat converti"],"color-picker":["Utilisez le sélecteur de couleurs pour choisir une couleur","Consultez les valeurs HEX, RGB et HSL instantanément","Copiez n'importe quel format en un clic"],"markdown-preview":["Écrivez votre Markdown sur le côté gauche","Consultez l'aperçu rendu en temps réel à droite","Prend en charge les titres, le gras, l'italique, le code et les liens"]};
const faq$2 = {"q1":"SLIT.IO est-il sûr à utiliser ?","a1":"Oui, c'est 100 % sûr. Tous les fichiers et données sont traités localement dans votre navigateur. Rien n'est envoyé à nos serveurs.","q2":"Dois-je payer pour l'utiliser ?","a2":"Non, tous les outils sont gratuits et sans publicité. Le projet est maintenu par des dons de la communauté.","q3":"Fonctionne-t-il hors ligne ?","a3":"Oui ! Grâce à la technologie PWA, après le premier accès, la plupart des outils fonctionnent même sans connexion Internet."};
const tools$3 = /* #__PURE__ */ JSON.parse("{\"background-remover\":{\"title\":\"Suppression d'arrière-plan d'image en ligne gratuite - 100 % automatique\",\"description\":\"Supprimez l'arrière-plan de vos photos instantanément avec l'IA. Haute qualité, gratuit et sans inscription. Le traitement est effectué à 100 % dans votre navigateur.\",\"icon\":\"🖼️\",\"features\":[\"Traitement IA local (ONNX Runtime)\",\"Conserve la résolution originale de l'image\",\"Confidentialité totale : les photos ne quittent pas votre PC\",\"Export en PNG transparent\"],\"faq\":[{\"q\":\"Le suppression d'arrière-plan est-il gratuit ?\",\"a\":\"Oui, SLIT.IO propose une suppression d'arrière-plan complètement gratuite et illimitée, sans frais cachés ni filigrane.\"},{\"q\":\"Mes photos sont-elles envoyées à un serveur ?\",\"a\":\"Non. Contrairement à d'autres sites, notre IA s'exécute directement dans votre navigateur. Vos images ne quittent jamais votre appareil.\"},{\"q\":\"Y a-t-il une limite de taille d'image ?\",\"a\":\"Nous n'imposons pas de limites strictes, mais les performances dépendent de votre matériel car le traitement est local.\"}]},\"file-decompressor\":{\"title\":\"Extracteur de fichiers ZIP et TAR en ligne gratuit\",\"description\":\"Extrayez les fichiers ZIP et TAR directement dans votre navigateur en toute sécurité. Décompressez des fichiers en ligne sans installation de logiciel, garantissant 100 % de confidentialité.\",\"icon\":\"📦\",\"features\":[\"Prise en charge des formats .zip et .tar\",\"Extraction individuelle des fichiers\",\"Traitement 100 % local (pas d'envoi)\",\"Aperçu du contenu de l'archive\"],\"faq\":[{\"q\":\"Puis-je extraire de grands fichiers ?\",\"a\":\"Oui, tant que votre navigateur dispose de mémoire disponible. SLIT.IO traite tout localement, il n'y a donc pas de limite d'envoi.\"},{\"q\":\"Le site prend-il en charge les fichiers protégés par mot de passe ?\",\"a\":\"Actuellement, nous prenons en charge l'extraction standard ZIP et TAR. La prise en charge des mots de passe est prévue dans notre feuille de route.\"}]},\"media-compressor\":{\"title\":\"Compresseur de vidéos et d'images en ligne - Sans perte de qualité\",\"description\":\"Réduisez la taille des vidéos MP4 et des images PNG/JPG/WEBP tout en maintenant une haute qualité. Compresseur média en ligne gratuit axé sur la confidentialité.\",\"icon\":\"🗜️\",\"features\":[\"Compression vidéo via FFmpeg WASM\",\"Réglage personnalisé de la qualité\",\"Confidentialité totale : traitement média local\",\"Prise en charge de MP4, WebM, PNG, JPG et WEBP\"],\"faq\":[{\"q\":\"La qualité vidéo baisse-t-elle considérablement ?\",\"a\":\"Vous avez un contrôle total sur le niveau de qualité. Notre outil recherche le meilleur équilibre entre taille et netteté.\"},{\"q\":\"La compression prend-elle longtemps ?\",\"a\":\"Cela dépend de la puissance de traitement de votre appareil, car nous utilisons le matériel local pour garantir votre confidentialité.\"}]},\"file-encryptor\":{\"title\":\"Chiffrement de fichiers AES-256 sécurisé en ligne\",\"description\":\"Protégez vos fichiers avec un chiffrement AES-256 bits directement dans le navigateur. Chiffrez et déchiffrez des fichiers localement avec un mot de passe en toute sécurité.\",\"icon\":\"🔒\",\"features\":[\"Algorithme AES-GCM 256 bits\",\"Dérivation de clé sécurisée (PBKDF2)\",\"Traitement local via l'API Web Crypto\",\"Fonctionne entièrement hors ligne après le chargement\"],\"faq\":[{\"q\":\"SLIT.IO stocke-t-il mon mot de passe ?\",\"a\":\"Jamais. Votre mot de passe et vos fichiers ne quittent jamais votre ordinateur. Si vous oubliez votre mot de passe, nous ne pouvons pas récupérer vos données.\"},{\"q\":\"Est-ce sûr pour les fichiers sensibles ?\",\"a\":\"Oui, car vous ne 'transmettez' rien. Le chiffrement se produit dans votre navigateur. C'est comme utiliser un logiciel local, mais sans rien installer.\"}]},\"hash-generator\":{\"title\":\"Générateur de hash SHA-256 sécurisé en ligne\",\"description\":\"Générez des hash SHA-256 pour tout texte ou fichier. Vérifiez l'intégrité des fichiers en ligne gratuitement avec un traitement 100 % local.\",\"icon\":\"🔢\",\"features\":[\"Hash instantanés pour les textes et les fichiers\",\"Comparaison de hash intégrée\",\"Confidentialité totale via l'API Web Crypto\",\"Interface claire et facile à utiliser\"],\"faq\":[{\"q\":\"Qu'est-ce qu'un hash SHA-256 ?\",\"a\":\"C'est une signature numérique unique pour vos données. Si un seul bit change dans le fichier, le hash sera complètement différent.\"},{\"q\":\"Puis-je générer des hash pour de grands fichiers ?\",\"a\":\"Oui, notre outil traite les fichiers par blocs localement, vous permettant de vérifier des fichiers de plusieurs Go en toute sécurité.\"}]},\"file-compressor\":{\"title\":\"Compresseur de fichiers ZIP en ligne gratuit\",\"description\":\"Créez des fichiers ZIP à partir de plusieurs fichiers facilement et en toute sécurité. Compressez des fichiers en ligne sans envoyer vos données dans le cloud.\",\"icon\":\"📁\",\"features\":[\"Création d'archives ZIP en temps réel\",\"Compression DEFLATE haute efficacité\",\"Pas de limite sur le nombre de fichiers\",\"Confidentialité totale : traitement local des fichiers\"],\"faq\":[{\"q\":\"Y a-t-il une limite de fichiers pour ZIP ?\",\"a\":\"Nous n'imposons pas de limites. La seule limite est la mémoire et la capacité de traitement de votre appareil.\"}]},\"word-counter\":{\"title\":\"Compteur de mots et de caractères en ligne gratuit\",\"description\":\"Comptez les mots, caractères, phrases et paragraphes en temps réel. Analysez le temps de lecture et de parole de votre texte gratuitement.\",\"icon\":\"📝\",\"features\":[\"Comptage en temps réel\",\"Estimation du temps de lecture et de parole\",\"Statistiques détaillées des paragraphes\",\"Traitement local instantané\"],\"faq\":[{\"q\":\"Mon texte est-il sauvegardé ?\",\"a\":\"Non. Tout le traitement du texte se produit dans la mémoire de votre navigateur et est supprimé dès que vous fermez la page.\"}]},\"file-converter\":{\"title\":\"Convertisseur de fichiers en ligne gratuit - Image, PDF et JSON\",\"description\":\"Convertissez des images, des PDF, du JSON et du CSV directement dans votre navigateur. Convertisseur de fichiers rapide et sécurisé sans envoi dans le cloud.\",\"icon\":\"🔄\",\"features\":[\"Conversion entre formats d'image (PNG, JPG, WEBP)\",\"Extraction des pages PDF en images\",\"Convertisseur JSON vers CSV et inversement\",\"Traitement local via Canvas et PDF.js\"],\"faq\":[{\"q\":\"Puis-je convertir un PDF en Word ?\",\"a\":\"Actuellement, nous nous concentrons sur les conversions visuelles et de données. Plus de formats à venir !\"}]},\"image-resizer\":{\"title\":\"Redimensionneur d'images en ligne gratuit\",\"description\":\"Modifiez les dimensions de vos images sans perdre en qualité. Redimensionnez des photos en ligne en toute sécurité et rapidement grâce au traitement local.\",\"icon\":\"📏\",\"features\":[\"Redimensionnement par largeur et hauteur\",\"Conservation du ratio d'aspect original\",\"Traitement via l'API Canvas\",\"Confidentialité garantie : les photos ne quittent pas votre PC\"],\"faq\":[{\"q\":\"L'image perd-elle en qualité lors du redimensionnement ?\",\"a\":\"Nous utilisons des algorithmes d'interpolation du navigateur pour garantir que l'image reste nette aux nouvelles dimensions.\"}]},\"json-formatter\":{\"title\":\"Formatteur et validateur JSON en ligne\",\"description\":\"Validez et formatez votre code JSON instantanément. Outil en ligne gratuit pour les développeurs axé sur la vitesse et la confidentialité.\",\"icon\":\"{}\",\"features\":[\"Embellissement instantané\",\"Minification JSON\",\"Validation de syntaxe en temps réel\",\"Traitement local sécurisé\"],\"faq\":[{\"q\":\"Est-il sûr de coller des données de production ici ?\",\"a\":\"Oui. Contrairement à d'autres formateurs, SLIT.IO n'envoie pas vos données à un serveur. Le traitement est 100 % sur votre ordinateur.\"}]},\"qr-generator\":{\"title\":\"Générateur de QR Code en ligne gratuit et personnalisable\",\"description\":\"Créez des QR Code pour des liens, du texte ou des identifiants Wi-Fi. Générez votre QR Code instantanément avec une confidentialité totale et sans suivi.\",\"icon\":\"📱\",\"features\":[\"Génération instantanée de QR Code\",\"Téléchargement PNG haute résolution\",\"Pas d'expiration : vos codes durent pour toujours\",\"Confidentialité totale : aucun suivi de données\"],\"faq\":[{\"q\":\"Les QR Code expirent-ils ?\",\"a\":\"Non. Les codes générés sont statiques et fonctionneront pour toujours, sans frais ni redirections.\"}]},\"exif-extractor\":{\"title\":\"Lecteur de métadonnées EXIF en ligne - Visualisez le GPS des photos\",\"description\":\"Extrayez les informations cachées de vos photos comme les coordonnées GPS, le modèle de l'appareil photo et la date. Consultez les métadonnées EXIF avec une confidentialité totale.\",\"icon\":\"ℹ️\",\"features\":[\"Visualisation des coordonnées GPS sur les cartes\",\"Données techniques de l'appareil photo (ISO, Mise au point, etc.)\",\"Confidentialité totale : lecture locale des métadonnées\",\"Prise en charge de JPEG, HEIC et plus\"],\"faq\":[{\"q\":\"Comment supprimer les métadonnées ?\",\"a\":\"En utilisant notre Compresseur Média, les métadonnées sensibles sont automatiquement supprimées pour votre protection.\"}]},\"password-generator\":{\"title\":\"Générateur de mots de passe en ligne gratuit - Fort et sécurisé\",\"description\":\"Générez instantanément des mots de passe forts et aléatoires. Contrôlez la longueur, les majuscules, les minuscules, les chiffres et les symboles. Tout est généré dans votre navigateur.\",\"icon\":\"🔑\",\"features\":[\"Génération aléatoire cryptographiquement sécurisée\",\"Longueur personnalisable (8 à 64 caractères)\",\"Inclusion/exclusion de majuscules, chiffres, symboles\",\"Indicateur de force instantané\"],\"faq\":[{\"q\":\"Les mots de passe générés sont-ils sécurisés ?\",\"a\":\"Oui. Les mots de passe sont générés en utilisant crypto.getRandomValues(), qui utilise la source aléatoire cryptographique du système d'exploitation.\"}]},\"base64-tool\":{\"title\":\"Encodeur et décodeur Base64 en ligne gratuit\",\"description\":\"Encodez du texte en Base64 ou décodez du Base64 en texte instantanément. Prend en charge Unicode complet y compris les émojis. Tout le traitement s'effectue localement dans votre navigateur.\",\"icon\":\"🔐\",\"features\":[\"Encodage et décodage Base64\",\"Prise en charge complète d'Unicode y compris les émojis\",\"Conversion instantanée\",\"Traitement 100 % côté client\"],\"faq\":[{\"q\":\"Qu'est-ce que Base64 ?\",\"a\":\"Base64 est un schéma d'encodage qui représente les données binaires sous forme de texte ASCII, couramment utilisé pour intégrer des données dans les URLs et les e-mails.\"}]},\"uuid-generator\":{\"title\":\"Générateur UUID v4 en ligne gratuit\",\"description\":\"Générez des UUID v4 (aléatoires) instantanément. Choisissez les majuscules ou minuscules, générez plusieurs UUID à la fois. Tout le traitement est local et privé.\",\"icon\":\"🆔\",\"features\":[\"Génération d'UUID v4 (cryptographiquement aléatoires)\",\"Option majuscules/minuscules\",\"Génération de jusqu'à 100 UUID à la fois\",\"Copie en un clic dans le presse-papiers\"],\"faq\":[{\"q\":\"Qu'est-ce qu'un UUID ?\",\"a\":\"Un UUID (Universally Unique Identifier) est un identifiant de 128 bits utilisé pour identifier de manière unique des informations dans les systèmes informatiques.\"}]},\"timestamp-converter\":{\"title\":\"Convertisseur de timestamp Unix en ligne gratuit\",\"description\":\"Convertissez entre les timestamps Unix et les dates lisibles par l'homme instantanément. Timestamp actuel en temps réel. Tout le traitement est local.\",\"icon\":\"⏱️\",\"features\":[\"Timestamp Unix actuel en temps réel\",\"Conversion timestamp vers date\",\"Conversion date vers timestamp\",\"Résultats instantanés, pas d'envoi\"],\"faq\":[{\"q\":\"Qu'est-ce qu'un timestamp Unix ?\",\"a\":\"Un timestamp Unix est le nombre de secondes écoulées depuis le 1er janvier 1970 (UTC), également connu sous le nom d'epoch Unix.\"}]},\"lorem-generator\":{\"title\":\"Générateur Lorem Ipsum en ligne gratuit\",\"description\":\"Générez du texte de test instantanément. Choisissez le nombre de mots. Parfait pour les maquettes de design et les tests de mise en page.\",\"icon\":\"📄\",\"features\":[\"Nombre de mots personnalisable (10 à 5000)\",\"Option de commencer par 'Lorem ipsum'\",\"Génération instantanée\",\"Copie en un clic\"],\"faq\":[{\"q\":\"Qu'est-ce que Lorem Ipsum ?\",\"a\":\"Lorem Ipsum est un texte de test couramment utilisé dans l'industrie du design et de l'impression pour démontrer la forme visuelle d'un document.\"}]},\"case-converter\":{\"title\":\"Convertisseur de casse de texte en ligne gratuit\",\"description\":\"Convertissez du texte en MAJUSCULES, minuscules, camelCase, snake_case, kebab-case, PascalCase et plus. Conversion instantanée dans votre navigateur.\",\"icon\":\"🔤\",\"features\":[\"8 styles de casse : minuscule, majuscule, titre, phrase, camel, snake, kebab, pascal\",\"Conversion instantanée\",\"Copie en un clic\",\"Fonctionne avec tout texte\"],\"faq\":[{\"q\":\"Qu'est-ce que le camelCase ?\",\"a\":\"Le camelCase est une convention de nommage où chaque mot commence par une majuscule sauf le premier mot, comme 'myVariableName'.\"}]},\"color-picker\":{\"title\":\"Sélecteur de couleurs en ligne gratuit - HEX, RGB, HSL\",\"description\":\"Choisissez n'importe quelle couleur et consultez instantanément ses valeurs HEX, RGB et HSL. Aperçu visuel de la couleur. Tout le traitement s'effectue localement dans votre navigateur.\",\"icon\":\"🎨\",\"features\":[\"Sélecteur de couleurs natif\",\"Conversion HEX, RGB, HSL\",\"Aperçu de la couleur en temps réel\",\"Copie des valeurs en un clic\"],\"faq\":[{\"q\":\"Qu'est-ce qu'une couleur HEX ?\",\"a\":\"Une couleur HEX est un nombre hexadécimal à 6 chiffres représentant des valeurs RGB, comme #6b21a8 pour le violet.\"}]},\"markdown-preview\":{\"title\":\"Éditeur d'aperçu Markdown en ligne gratuit\",\"description\":\"Écrivez du Markdown à gauche, consultez l'aperçu rendu à droite. Prend en charge les titres, le gras, l'italique, le code, les liens et les listes. Tout dans votre navigateur.\",\"icon\":\"📑\",\"features\":[\"Aperçu en temps réel\",\"Prise en charge des titres, gras, italique, code\",\"Prise en charge des liens et des listes\",\"Éditeur et aperçu côte à côte\"],\"faq\":[{\"q\":\"Qu'est-ce que Markdown ?\",\"a\":\"Markdown est un langage de balisage léger utilisé pour formater du texte en brut, couramment utilisé pour la documentation, les README et les forums.\"}]},\"jwt-decoder\":{\"title\":\"Décodeur JWT\",\"description\":\"Décodez et inspectez les tokens JWT instantanément dans votre navigateur. Voir en-tête, payload et signature.\",\"icon\":\"🔑\",\"features\":[\"Décode les tokens JWT instantanément\",\"Affiche en-tête, payload et signature\",\"Formate automatiquement les dates\",\"100% côté client\"],\"faq\":[{\"q\":\"Qu'est-ce qu'un JWT ?\",\"a\":\"JSON Web Token est un moyen compact et URL-safe de représenter des réclamations entre deux parties.\"},{\"q\":\"Mes données sont-elles envoyées à un serveur ?\",\"a\":\"Non. Tout est décodé localement dans votre navigateur.\"}]},\"regex-tester\":{\"title\":\"Testeur Regex\",\"description\":\"Testez les expressions régulières instantanément avec correspondance et mise en surbrillance.\",\"icon\":\"🔍\",\"features\":[\"Correspondance en direct avec surbrillance\",\"Supporte les drapeaux g, i, m, s\",\"Affiche les groupes et indices\",\"Affichage des erreurs pour motifs invalides\"],\"faq\":[{\"q\":\"Quelle syntaxe regex est supportée ?\",\"a\":\"Syntaxe regex JavaScript complète incluant groupes de capture.\"},{\"q\":\"Les correspondances sont-elles surlignées ?\",\"a\":\"Oui, toutes les correspondances sont en surbrillance jaune dans le texte.\"}]},\"text-diff\":{\"title\":\"Comparateur de Différences\",\"description\":\"Comparez deux textes côte à côte avec des différences codées par couleur.\",\"icon\":\"📊\",\"features\":[\"Comparaison côte à côte\",\"Ajouts et suppressions codés par couleur\",\"Option de formatage JSON\",\"Intervertir les panneaux en un clic\"],\"faq\":[{\"q\":\"Comment fonctionne l'algorithme ?\",\"a\":\"Utilise l'algorithme LCS pour trouver l'édition minimale.\"},{\"q\":\"Puis-je comparer du JSON ?\",\"a\":\"Oui, utilisez le bouton Formater avant de comparer.\"}]}}");
const blog$2 = {"title":"Blog","description":"Articles sur la confidentialité, le traitement côté client et les outils de développement web.","backToList":"Retour à tous les articles","readMore":"Lire la suite","minRead":"min de lecture","minutesShort":"min"};
const footer$2 = {"rights":"Tous droits réservés.","navigation":"Navigation","community":"Communauté","supportTitle":"Soutenez-nous","supportText":"Vous aimez SLIT.IO ? Pensez à soutenir le projet !","tools":"Outils","feedback":"Avis","about":"À propos","privacy":"Confidentialité"};
const theme$2 = {"toggle":"Changer de thème"};
const search$2 = {"clear":"Effacer la recherche","noResultsFeedback":"Vous ne trouvez pas un outil ? Suggérez-en un !","suggestTool":"Suggérer un outil"};
const recentTools$2 = {"title":"Récemment utilisés"};
const feedbackPage$2 = {"title":"Laissez votre avis","description":"Votre opinion est très importante pour nous ! Utilisez le formulaire ci-dessous pour suggérer de nouveaux outils, signaler des problèmes, ou simplement nous dire quel est votre outil préféré.","thanks":"Nous apprécions votre temps et votre contribution !","sendAnother":"Envoyer un autre"};
const supportPage$2 = {"title":"Soutenir SLIT.IO","description":"SLIT.IO est un projet indépendant, maintenu avec l'objectif de fournir des outils utiles, gratuits et respectueux de la vie privée. Si vous trouvez ce site utile, n'hésitez pas à faire un petit don. Votre aide est essentielle pour couvrir les coûts de maintenance et le développement de nouvelles fonctionnalités !"};
const toolPage$2 = {"faq":"Questions fréquentes","related":"Outils connexes","howToUse":"Comment utiliser","whyChoose":"Pourquoi choisir SLIT.IO","step1":"Étape 1","step2":"Étape 2","step3":"Étape 3","whyLocal":"Traitement 100 % local","whyLocalDesc":"Vos fichiers ne quittent jamais votre navigateur. Tout est traité localement à l'aide de JavaScript et de WebAssembly.","whyFree":"Complètement gratuit","whyFreeDesc":"Pas de frais cachés, pas de filigrane, pas d'inscription requise. Tous les outils sont 100 % gratuits.","whyPrivacy":"Confidentialité d'abord","whyPrivacyDesc":"Pas de collecte de données, pas de cookies de suivi, pas de traitement côté serveur. Votre vie privée est garantie.","supportCta":"Vous avez aimé cet outil ? Pensez à soutenir le projet pour le maintenir gratuit et sans publicité.","supportButton":"Soutenir le projet"};
const components$2 = /* #__PURE__ */ JSON.parse("{\"jsonFormatter\":{\"placeholder\":\"Collez votre JSON ici...\",\"format\":\"Formater le JSON\",\"minify\":\"Minifier le JSON\",\"validate\":\"Valider le JSON\",\"invalid\":\"JSON invalide !\",\"valid\":\"JSON valide !\",\"clear\":\"Effacer\",\"copy\":\"Copier\",\"copied\":\"Copié !\"},\"qrGenerator\":{\"placeholder\":\"Entrez une URL ou un texte pour le QR Code...\",\"download\":\"Télécharger le QR Code\",\"error\":\"Erreur lors de la génération du QR Code\",\"preview\":\"Aperçu du QR Code\"},\"exifExtractor\":{\"selectImage\":\"Sélectionner une photo\",\"noExif\":\"Aucune métadonnée EXIF trouvée dans cette image.\",\"basicInfo\":\"Informations de base\",\"cameraSettings\":\"Paramètres de l'appareil photo\",\"location\":\"Emplacement\",\"make\":\"Marque\",\"model\":\"Modèle\",\"software\":\"Logiciel\",\"dateTime\":\"Date/Heure\",\"exposure\":\"Exposition\",\"aperture\":\"Ouverture\",\"iso\":\"ISO\",\"focalLength\":\"Distance focale\",\"gps\":\"Coordonnées GPS\",\"readingMetadata\":\"Lecture des métadonnées...\",\"viewOnMaps\":\"Voir sur Google Maps\",\"noGps\":\"Aucune coordonnée GPS trouvée\",\"altPreview\":\"Aperçu de la photo\",\"errorParsing\":\"Erreur lors de l'analyse des données EXIF\",\"showAllTags\":\"Afficher toutes les balises\",\"hideAllTags\":\"Masquer les balises\"},\"loading\":{\"message\":\"Chargement de l'outil...\",\"error\":\"Erreur : l'outil avec l'ID \\\"{id}\\\" est introuvable ou n'est pas implémenté.\",\"fallbackError\":\"Une erreur s'est produite lors du chargement de cet outil. Veuillez essayer de recharger la page.\",\"genericPhrases\":[\"Un instant, la magie opère...\",\"Traitement de vos fichiers...\",\"Presque prêt ! Nous prenons un café pendant le traitement...\",\"Nous travaillons dur pour tout rendre parfait.\",\"Juste un instant...\",\"Nous faisons de notre mieux !\",\"On compte les pixels... il y en a beaucoup !\",\"Compression, chiffrement, conversion... ouf !\",\"Vos fichiers sont entre de bonnes mains.\"]},\"fileCompressor\":{\"selectFiles\":\"Sélectionner des fichiers\",\"filesSelected\":\"fichier(s) sélectionné(s)\",\"compressButton\":\"Compresser\",\"compressing\":\"Compression des fichiers...\",\"selectedFilesTitle\":\"Fichiers sélectionnés :\",\"compressedFileReadyTitle\":\"Fichier compressé prêt !\",\"download\":\"Télécharger\",\"downloadNameZip\":\"fichiers.zip\",\"downloadNameTar\":\"fichiers.tar\",\"errorNoFiles\":\"Veuillez sélectionner au moins un fichier à compresser.\",\"dragAndDrop\":\"Glissez-déposez des fichiers ici\",\"clear\":\"Effacer\",\"outputFormat\":\"Format de sortie\",\"errorCompressing\":\"Une erreur s'est produite lors de la compression des fichiers :\"},\"mediaCompressor\":{\"selectImage\":\"Sélectionner une image ou une vidéo\",\"quality\":\"Qualité\",\"compressButton\":\"Compresser l'image\",\"compressVideoButton\":\"Compresser la vidéo\",\"processing\":\"Compression du média...\",\"original\":\"Original\",\"compressed\":\"Compressé\",\"reduction\":\"de réduction\",\"waiting\":\"En attente de la compression...\",\"errorInvalidFile\":\"Veuillez sélectionner un fichier image (JPEG, PNG, WEBP) ou vidéo (MP4, WebM, OGG) valide.\",\"errorCanvas\":\"Impossible d'obtenir le contexte du canvas.\",\"dragAndDrop\":\"Glissez-déposez une image ou une vidéo ici\",\"selectAnother\":\"Sélectionner un autre fichier\",\"downloadPrefix\":\"compressé\",\"download\":\"Télécharger\",\"errorWorker\":\"Erreur lors du chargement du processeur média. Veuillez réessayer.\",\"errorLoadFFmpeg\":\"Erreur lors du chargement du processeur vidéo. Veuillez réessayer.\",\"errorCompressVideo\":\"Erreur lors de la compression de la vidéo. Veuillez réessayer.\",\"estimated\":\"Estimé\"},\"fileConverter\":{\"selectFile\":\"Sélectionner un fichier\",\"convertTo\":\"Convertir en :\",\"convert\":\"Convertir\",\"converting\":\"Conversion du fichier...\",\"download\":\"Télécharger\",\"original\":\"Original\",\"converted\":\"Converti\",\"waiting\":\"En attente de la conversion...\",\"errorInvalidFile\":\"Veuillez sélectionner un fichier valide (image, PDF, JSON, CSV).\",\"errorCanvas\":\"Impossible d'obtenir le contexte du canvas.\",\"errorConversionFailed\":\"La conversion a échoué. Veuillez réessayer.\",\"errorConversion\":\"Erreur lors de la conversion :\",\"errorInvalidJson\":\"JSON invalide ou vide. Assurez-vous qu'il s'agit d'un tableau d'objets.\",\"errorParsingJson\":\"Erreur lors de l'analyse du JSON. Vérifiez la syntaxe.\",\"errorInvalidCsv\":\"CSV invalide ou vide. Assurez-vous qu'il contient des en-têtes et des données.\",\"errorParsingCsv\":\"Erreur lors de l'analyse du CSV. Vérifiez la syntaxe.\",\"noPreview\":\"Pas d'aperçu\"},\"fileEncryptor\":{\"encrypt\":\"Chiffrer le fichier\",\"decrypt\":\"Déchiffrer le fichier\",\"passwordPlaceholder\":\"Entrez votre mot de passe secret\",\"processing\":\"Traitement...\",\"encryptButton\":\"Chiffrer le fichier\",\"decryptButton\":\"Déchiffrer le fichier\",\"result\":\"Résultat :\",\"errorFillFile\":\"Veuillez sélectionner un fichier et entrer le mot de passe.\",\"errorFillEncryptedFile\":\"Veuillez sélectionner un fichier chiffré et entrer le mot de passe.\",\"errorDecrypt\":\"Erreur de déchiffrement. Vérifiez le mot de passe ou le fichier chiffré.\",\"errorEncrypt\":\"Erreur de chiffrement. Veuillez réessayer.\",\"errorCryptoNotAvailable\":\"Les fonctionnalités de chiffrement ne sont pas disponibles dans ce navigateur ou ce contexte. Veuillez vous assurer que vous utilisez un navigateur moderne via HTTPS.\",\"dragAndDrop\":\"Glissez-déposez un fichier ici\",\"selectFile\":\"Sélectionner un fichier\",\"download\":\"Télécharger\",\"passwordStrength\":\"Force du mot de passe\",\"strengthWeak\":\"Faible\",\"strengthMedium\":\"Moyen\",\"strengthStrong\":\"Fort\",\"strengthVeryStrong\":\"Très fort\"},\"passwordGenerator\":{\"placeholder\":\"Cliquez sur 'Générer' pour créer un mot de passe\",\"generate\":\"Générer un mot de passe\",\"length\":\"Longueur\",\"uppercase\":\"Majuscules (A-Z)\",\"lowercase\":\"Minuscules (a-z)\",\"numbers\":\"Chiffres (0-9)\",\"symbols\":\"Symboles (!@#$...)\",\"copied\":\"Copié !\",\"outputLabel\":\"Mot de passe généré\",\"noCharset\":\"Sélectionnez au moins un type de caractère\",\"strength\":{\"weak\":\"Faible\",\"medium\":\"Moyen\",\"strong\":\"Fort\"}},\"base64\":{\"encode\":\"Encoder\",\"decode\":\"Décoder\",\"inputLabel\":\"Texte d'entrée\",\"inputPlaceholder\":\"Entrez du texte à encoder...\",\"inputPlaceholderDecode\":\"Entrez une chaîne Base64 à décoder...\",\"encodeButton\":\"Encoder en Base64\",\"decodeButton\":\"Décoder depuis Base64\",\"result\":\"Résultat\",\"copy\":\"Copier\",\"copied\":\"Copié !\",\"error\":\"Entrée invalide. Veuillez vérifier votre texte.\"},\"uuid\":{\"count\":\"Quantité\",\"uppercase\":\"Majuscules\",\"generate\":\"Générer\",\"copyAll\":\"Tout copier\",\"copied\":\"Copié !\",\"copiedAll\":\"Tous les UUID copiés !\"},\"timestamp\":{\"current\":\"Timestamp Unix actuel\",\"tsToDate\":\"Timestamp → Date\",\"tsPlaceholder\":\"Entrez un timestamp Unix...\",\"dateToTs\":\"Date → Timestamp\",\"invalidTimestamp\":\"Timestamp invalide\",\"invalidDate\":\"Date invalide\",\"copied\":\"Copié !\"},\"lorem\":{\"wordCount\":\"Nombre de mots\",\"startLorem\":\"Commencer par 'Lorem ipsum'\",\"generate\":\"Générer\",\"copy\":\"Copier\",\"copied\":\"Copié !\",\"charCount\":\"Caractères\"},\"caseConverter\":{\"inputLabel\":\"Texte d'entrée\",\"placeholder\":\"Entrez du texte à convertir...\",\"result\":\"Résultat\",\"copy\":\"Copier\",\"copied\":\"Copié !\",\"cases\":{\"lowercase\":\"minuscule\",\"uppercase\":\"MAJUSCULE\",\"titlecase\":\"Première Lettre En Majuscule\",\"sentencecase\":\"Première lettre en majuscule\",\"camelcase\":\"camelCase\",\"snakecase\":\"snake_case\",\"kebabcase\":\"kebab-case\",\"pascalcase\":\"PascalCase\"}},\"colorPicker\":{\"pickerLabel\":\"Sélecteur de couleurs\",\"preview\":\"Aperçu de la couleur\",\"copied\":\"Copié !\"},\"markdown\":{\"input\":\"Markdown\",\"preview\":\"Aperçu\"},\"hashGenerator\":{\"placeholder\":\"Entrez du texte pour générer un hash SHA-256...\",\"generating\":\"Génération...\",\"generateButton\":\"Générer le hash\",\"generatedHash\":\"Hash SHA-256 généré :\",\"verifyOptional\":\"Vérifier le hash (facultatif) :\",\"verifyPlaceholder\":\"Collez un hash à comparer...\",\"match\":\"✅ Les hash correspondent !\",\"noMatch\":\"❌ Les hash ne correspondent PAS !\",\"errorGeneratingHash\":\"Erreur lors de la génération du hash.\",\"errorCryptoNotAvailable\":\"Les fonctionnalités de chiffrement ne sont pas disponibles dans ce navigateur ou ce contexte. Veuillez vous assurer que vous utilisez un navigateur moderne via HTTPS.\",\"clear\":\"Effacer\",\"copy\":\"Copier\",\"copied\":\"Copié !\"},\"backgroundRemover\":{\"selectImage\":\"Sélectionner une image\",\"processing\":\"Traitement...\",\"original\":\"Original\",\"result\":\"Résultat\",\"waiting\":\"En attente de l'image...\",\"resultHere\":\"Le résultat apparaîtra ici.\",\"download\":\"Télécharger\",\"errorProcessing\":\"Erreur : le traitement de l'image n'a pas retourné de résultat valide.\",\"dragAndDrop\":\"Glissez-déposez une image ici\",\"selectAnother\":\"Sélectionner une autre image\",\"errorInvalidFile\":\"Veuillez sélectionner un fichier image valide.\",\"altResult\":\"Image avec arrière-plan supprimé\",\"downloadName\":\"sans-arriere-plan\",\"loadingPhrases\":[\"Un instant, la magie opère...\",\"Nous supprimons l'arrière-plan, pixel par pixel !\",\"Presque prêt ! Nous prenons un café pendant le traitement...\",\"Ne vous inquiétez pas, nous ne supprimerons pas votre bonne humeur !\",\"On compte les pixels... il y en a beaucoup !\",\"Traitement de votre image plus vite que la foudre (presque) !\",\"Préparation de l'image pour votre prochain grand projet.\",\"Patientez, nous donnons un coup de fraîcheur à votre photo.\",\"Votre arrière-point est sur le point de disparaître !\",\"Nous travaillons dur pour rendre votre image parfaite.\"]},\"wordCounter\":{\"placeholder\":\"Collez votre texte ici...\",\"words\":\"Mots\",\"characters\":\"Caractères\",\"sentences\":\"Phrases\",\"paragraphs\":\"Paragraphes\",\"readingTime\":\"Temps de lecture\",\"speakingTime\":\"Temps de parole\",\"minutes\":\"min\",\"seconds\":\"sec\",\"clear\":\"Effacer\",\"copy\":\"Copier\",\"copied\":\"Copié !\"},\"fileDecompressor\":{\"readingArchive\":\"Lecture de l'archive...\",\"selectArchive\":\"Sélectionner une archive\",\"fileContents\":\"Contenu du fichier :\",\"fileName\":\"Nom du fichier\",\"size\":\"Taille\",\"action\":\"Action\",\"folder\":\"Dossier\",\"download\":\"Télécharger\",\"errorInvalidArchive\":\"Veuillez sélectionner un fichier .zip ou .tar valide.\",\"errorReadingArchive\":\"Une erreur s'est produite lors de la lecture du fichier. Il est peut-être corrompu ou dans un format non pris en charge.\",\"dragAndDrop\":\"Glissez-déposez un fichier .zip ou .tar ici\",\"selectAnother\":\"Sélectionner un autre fichier\"},\"imageResizer\":{\"selectImage\":\"Sélectionner une image\",\"dragAndDrop\":\"Glissez-déposez une image ici\",\"errorInvalidFile\":\"Veuillez sélectionner un fichier image valide.\",\"original\":\"Original\",\"resized\":\"Redimensionné\",\"waiting\":\"En attente du redimensionnement...\",\"width\":\"Largeur\",\"height\":\"Hauteur\",\"resizeButton\":\"Redimensionner l'image\",\"resizing\":\"Redimensionnement de l'image...\",\"download\":\"Télécharger\",\"errorDimensions\":\"Veuillez entrer une largeur et une hauteur valides.\",\"errorCanvas\":\"Impossible d'obtenir le contexte du canvas.\",\"errorLoadingImage\":\"Erreur lors du chargement de l'image.\",\"errorReadingFile\":\"Erreur lors de la lecture du fichier.\"},\"feedbackForm\":{\"nameLabel\":\"Nom\",\"namePlaceholder\":\"Votre nom (facultatif)\",\"emailLabel\":\"E-mail\",\"emailPlaceholder\":\"Votre e-mail (pour contact)\",\"messageLabel\":\"Message\",\"messagePlaceholder\":\"Votre message...\",\"submitButton\":\"Envoyer l'avis\",\"sending\":\"Envoi en cours...\",\"successMessage\":\"Avis envoyé avec succès ! Merci.\",\"errorMessage\":\"Erreur lors de l'envoi de l'avis. Veuillez réessayer plus tard.\",\"successHeading\":\"Succès !\"},\"jwt\":{\"placeholder\":\"Collez votre token JWT ici...\",\"decodeButton\":\"Décoder JWT\",\"paste\":\"Coller du Presse-papiers\",\"copied\":\"Copié dans le presse-papiers\",\"empty\":\"Veuillez entrer un token JWT\",\"invalid\":\"Format JWT invalide. 3 parties séparées par des points attendues.\",\"decodeError\":\"Échec du décodage du token. Vérifiez le format.\",\"copy\":\"Copier\"},\"regex\":{\"pattern\":\"Motif Regex\",\"patternPlaceholder\":\"ex. ^\\\\d{3}-\\\\d{4}$\",\"testString\":\"Texte de Test\",\"testPlaceholder\":\"Entrez le texte à tester...\",\"result\":\"Résultat de Correspondance\",\"matchDetails\":\"Détails de Correspondance\",\"invalidPattern\":\"Motif d'expression régulière invalide\",\"copied\":\"Copié dans le presse-papiers\"},\"diff\":{\"left\":\"Original\",\"right\":\"Modifié\",\"leftPlaceholder\":\"Collez le texte original ici...\",\"rightPlaceholder\":\"Collez le texte modifié ici...\",\"compare\":\"Comparer\",\"swap\":\"Intervertir\",\"clear\":\"Effacer\",\"formatJson\":\"Formater JSON\",\"formatted\":\"Texte formaté en JSON\",\"added\":\"ajoutés\",\"removed\":\"supprimés\",\"unchanged\":\"inchangés\"}}");
const privacyPage$2 = {"title":"Politique de confidentialité","lastUpdated":"Dernière mise à jour : juillet 2026","intro":"SLIT.IO est construit sur une base de confidentialité. Cette politique explique comment nous traitons vos données — ou plus précisément, comment nous ne le faisons pas.","section1Title":"1. Aucune collecte de données","section1":"SLIT.IO ne collecte, ne stocke et ne transmet aucune donnée personnelle. Tous les outils traitent les fichiers et le texte entièrement dans votre navigateur à l'aide de JavaScript côté client et de WebAssembly. Aucune donnée ne quitte jamais votre appareil.","section2Title":"2. Pas de traitement côté serveur","section2":"Lorsque vous utilisez un outil sur SLIT.IO — qu'il s'agisse de compresser une image, de chiffrer un fichier, de compter des mots ou de supprimer un arrière-plan — le traitement s'effectue à 100 % localement dans votre navigateur web. Vos fichiers ne sont jamais envoyés à un serveur.","section3Title":"3. Analytique","section3":"Nous utilisons Vercel Web Analytics et Speed Insights, qui collectent des métriques anonymes et agrégées de vues de page et de performances (telles que le temps de chargement). Ces données sont non personnelles et ne peuvent pas être utilisées pour identifier des utilisateurs individuels. Aucun cookie n'est défini à des fins analytiques.","section4Title":"4. Cookies","section4":"SLIT.IO utilise uniquement une seule entrée de stockage local pour mémoriser votre préférence de thème (mode clair/sombre). Aucun cookie de suivi n'est utilisé.","section5Title":"5. Services tiers","section5":"Certains outils téléchargent des modèles de traitement (tels que les modèles ONNX pour la suppression d'arrière-plan) depuis des CDN tiers. Ces téléchargements sont anonymes — aucune information personnelle n'est envoyée. Aucun autre service tiers n'a accès à vos données.","section6Title":"6. Contact","section6":"Si vous avez des questions sur cette politique de confidentialité, vous pouvez nous contacter via le formulaire d'avis."};
const aboutPage$2 = {"title":"À propos de SLIT.IO","description":"SLIT.IO est une collection ouverte d'outils web qui s'exécutent entièrement dans votre navigateur. Rapide, sécurisé et privé.","missionTitle":"Notre mission","mission":"Fournir des outils web puissants, gratuits et respectueux de la vie privée que tout le monde peut utiliser sans installer de logiciel ni créer de compte.","howTitle":"Comment ça marche","how":"Chaque outil utilise des technologies web modernes — JavaScript, WebAssembly, Canvas et l'API Web Crypto — pour traiter vos fichiers directement dans votre navigateur. Rien n'est jamais envoyé à un serveur.","openSourceTitle":"Open source","openSource":"SLIT.IO est open source. Vous pouvez consulter le code, signaler des problèmes ou contribuer sur GitHub.","github":"Voir sur GitHub","feedbackTitle":"Contactez-nous","feedback":"Vous avez une suggestion, trouvé un bug ou voulez collaborer ? Nous serions ravis d'avoir de vos nouvelles."};
const notFound$2 = {"title":"Page non trouvée - SLIT.IO","description":"La page que vous recherchez n'existe pas.","heading":"404","message":"Page non trouvée.","backHome":"Retour à l'accueil"};
const supportFab$2 = {"openLabel":"Soutenir le projet","title":"Soutenir SLIT.IO","description":"Aidez à maintenir le projet gratuit et sans publicité.","kofi":"Offrez-moi un café","pix":"Copier la clé PIX","paypal":"PayPal","viewAll":"Voir toutes les options","copied":"Copié !"};
const homepage$2 = {"openSource":"Open Source sur GitHub","mitLicense":"Licence MIT","clientSide":"100% Côté Client","whyTitle":"Pourquoi SLIT.IO?","ffmpegTitle":"FFmpeg dans le Navigateur","ffmpegDesc":"Compression vidéo avec FFmpeg compilé en WebAssembly. Traitez MP4, WebM et plus sans rien télécharger.","aiTitle":"Suppression d'Arrière-plan par IA","aiDesc":"Supprimez les arrière-plans d'images en utilisant les modèles d'IA ONNX Runtime entièrement dans votre navigateur. Pas de serveur, pas d'upload.","zeroTitle":"Zéro Collecte de Données","zeroDesc":"Pas de comptes, pas de suivi, pas de cookies. Tout s'exécute localement avec Web Crypto API et les APIs modernes du navigateur.","techTitle":"Stack Technologique Fiable","videoProcessing":"Traitement vidéo","aiInference":"Inférence IA","modernFramework":"Framework moderne","feedbackTitle":"Vous n'avez pas trouvé ce que vous cherchiez ?","feedbackDesc":"N'hésitez pas à laisser votre avis et votre demande. Nous vous répondrons dans les plus brefs délais.","feedbackCta":"Laisser votre avis"};
const a11y$2 = {"tocTitle":"Table des matières","close":"Fermer","languageSelector":"Sélecteur de langue","switchTo":"Changer pour"};
const fr = {
  site: site$2,
  home: home$2,
  nav: nav$2,
  categories: categories$2,
  donation: donation$2,
  privacyReport: privacyReport$2,
  howItWorks: howItWorks$2,
  howToUse: howToUse$2,
  faq: faq$2,
  tools: tools$3,
  blog: blog$2,
  footer: footer$2,
  theme: theme$2,
  search: search$2,
  recentTools: recentTools$2,
  feedbackPage: feedbackPage$2,
  supportPage: supportPage$2,
  toolPage: toolPage$2,
  components: components$2,
  privacyPage: privacyPage$2,
  aboutPage: aboutPage$2,
  notFound: notFound$2,
  supportFab: supportFab$2,
  homepage: homepage$2,
  a11y: a11y$2,
};

const site$1 = {"title":"SLIT<span class=\"text-purple-500\">.IO</span> - Schnelle & sichere Online-Werkzeuge","plainTitle":"SLIT.IO - Schnelle & sichere Online-Werkzeuge","description":"Ihre Sammlung von Werkzeugen, die direkt im Browser laufen. Schnell, sicher und privat.","lang":"de-DE","allTools":"Alle Werkzeuge"};
const home$1 = {"searchPlaceholder":"Nach Werkzeugen suchen (z. B. PDF, Bild, Konverter)...","noResults":"Ups! Keine Werkzeuge gefunden, die zu Ihrer Suche passen."};
const nav$1 = {"feedback":"Feedback","support":"Projekt unterstützen","about":"Über uns","privacy":"Datenschutz","blog":"Blog","openMenu":"Menü öffnen"};
const categories$1 = {"images":"Bilder","files":"Dateien","text":"Text","converters":"Konverter","media":"Medien","generators":"Generatoren"};
const donation$1 = {"title":"Mit Pix unterstützen","description":"Scannen Sie den untenstehenden QR-Code mit Ihrer Banking-App. Schnell, einfach und gebührenfrei! (Verfügbar in Brasilien)","orKey":"Oder verwenden Sie den Zufallsschlüssel:","international":"Internationale Unterstützung","crypto":"Kryptowährungen","copy":"Kopieren","copied":"Kopiert!","pixKeyLabel":"Pix-Schlüssel","qrCodeAlt":"Pix QR-Code","methods":{"paypal":"PayPal","stripe":"Karte (Stripe)","kofi":"Kauf mir einen Kaffee / Ko-fi","btc":"Bitcoin (BTC)","eth":"Ethereum (ETH)","usdt":"USDT (TRC20)"},"descriptions":{"paypal":"Schnell und sicher. Akzeptiert Guthaben und Karten.","stripe":"Mit Kredit-/Debitkarte spenden.","kofi":"Kaufen Sie dem Entwickler einen Kaffee.","crypto":"Volle Privatsphäre und keine Vermittler."}};
const privacyReport$1 = {"title":"Verifizierte Privatsphäre","badge":"100% lokal","description":"Keine Daten verlassen Ihren Browser. Die Verarbeitung erfolgt vollständig auf Ihrem Gerät mithilfe der Web Crypto API, WebAssembly und anderer modernster Technologien."};
const howItWorks$1 = {"title":"So funktioniert es","background-remover":"Verwendet das KI-Modell „RMBG“, das lokal in Ihrem Browser über die ONNX Runtime Web-Bibliothek läuft. Die Bildverarbeitung erfolgt auf Ihrer CPU/GPU, ohne dass etwas an externe Server gesendet wird.","file-decompressor":"Verwendet JSZip- und js-untar-Bibliotheken, um die Binärstruktur komprimierter Dateien direkt im Browser-Speicher zu lesen und eine einzelne Dateiextraktion zu ermöglichen.","media-compressor":"Nutzt FFmpeg, das für WebAssembly (WASM) kompiliert wurde. Dies bringt die Leistung des weltweit meistgenutzten Videobearbeitungstools in Ihren Browser.","file-encryptor":"Verwendet die native Web Crypto API des Browsers mit dem 256-Bit AES-GCM-Algorithmus. Das Passwort wird mithilfe von PBKDF2 mit 100.000 Iterationen von SHA-256 abgeleitet.","hash-generator":"Nutzt die Funktion „subtle.digest“ der Web Crypto API, um den SHA-256-Hash von Texten oder Dateien sofort und sicher zu berechnen.","file-compressor":"Verwendet die JSZip-Bibliothek, um eine neue komprimierte Datei im Speicher zu erstellen und die ausgewählten Dateien mit dem maximalen DEFLATE-Komprimierungslevel zu pakieren.","word-counter":"Wendet reguläre Ausdrücke und JavaScript-String-Verarbeitungslogik an, um den Text zu analysieren und detaillierte Statistiken in Echtzeit zu berechnen.","file-converter":"Kombiniert die Canvas API für Bilder und PDF.js für Dokumente und ermöglicht die Konvertierung visueller Formate ohne Abhängigkeit von Cloud-Verarbeitung.","image-resizer":"Verwendet die Canvas API des Browsers, um das Bild in den neuen angegebenen Abmessungen neu zu zeichnen, und wendet Interpolationsalgorithmen an, um die Qualität zu erhalten.","json-formatter":"Nutzt die nativen JSON.parse- und JSON.stringify-Methoden mit benutzerdefiniertem Einzug, um JSON-Datenstrukturen sofort zu validieren und zu formatieren.","qr-generator":"Verwendet Punktmatrix-Generierungsalgorithmen, um Zeichenketten in visuelle QR-Code-Muster umzuwandeln, und rendert das Ergebnis auf einem Canvas zum Download.","exif-extractor":"Verwendet die exifr-Bibliothek, um Binärpuffer von Bildern zu lesen und versteckte Metadaten wie GPS-Koordinaten, Kameramodell und Belichtungseinstellungen zu extrahieren."};
const howToUse$1 = {"background-remover":["Klicken Sie auf „Bild auswählen“ oder ziehen Sie ein Foto per Drag-and-Drop hierher","Warten Sie einige Sekunden, während die KI Ihr Bild verarbeitet","Laden Sie das Ergebnis mit transparentem Hintergrund herunter"],"file-decompressor":["Klicken Sie auf „Archiv auswählen“ oder ziehen Sie eine .zip- oder .tar-Datei per Drag-and-Drop hierher","Durchsuchen Sie den Inhalt des Archivs","Laden Sie einzelne Dateien herunter oder extrahieren Sie alle"],"media-compressor":["Wählen Sie eine Bild- oder Videodatei aus","Passen Sie bei Bedarf den Qualitätsregler an","Klicken Sie auf „Komprimieren“ und laden Sie die optimierte Datei herunter"],"file-encryptor":["Wählen Sie eine Datei aus und geben Sie ein starkes Passwort ein","Wählen Sie zwischen Ver- und Entschlüsselungsmodus","Laden Sie die ver-/entschlüsselte Datei sicher herunter"],"hash-generator":["Geben Sie Text ein oder wählen Sie eine Datei zum Hashen aus","Der SHA-256-Hash wird sofort generiert","Kopieren Sie den Hash oder vergleichen Sie ihn mit einem anderen Wert"],"file-compressor":["Wählen Sie eine oder mehrere Dateien zum Komprimieren aus","Wählen Sie zwischen ZIP- und TAR-Format","Laden Sie das komprimierte Archiv herunter"],"word-counter":["Fügen Sie Ihren Text im Eingabebereich ein oder tippen Sie ihn ein","Sehen Sie Statistiken in Echtzeit (Wörter, Zeichen, Sätze)","Kopieren Sie die Ergebnisse oder löschen Sie sie zum Neustart"],"file-converter":["Wählen Sie eine Datei zum Konvertieren aus","Wählen Sie das Ausgabeformat","Laden Sie die konvertierte Datei herunter"],"image-resizer":["Wählen Sie ein Bild zum Ändern der Größe aus","Geben Sie die gewünschte Breite und Höhe ein","Laden Sie das Bild in der neuen Größe herunter"],"json-formatter":["Fügen Sie Ihre JSON-Daten in den Editor ein","Klicken Sie auf „Formatieren“ zum Verschönern oder „Minimieren“ zum Komprimieren","Kopieren Sie das Ergebnis in die Zwischenablage"],"qr-generator":["Geben Sie eine URL, Text oder Wi-Fi-Zugangsdaten ein","Der QR-Code wird sofort generiert","Laden Sie den QR-Code als PNG-Bild herunter"],"exif-extractor":["Wählen Sie ein Foto aus (JPEG, HEIC usw.)","Sehen Sie GPS-Koordinaten, Kameraeinstellungen und mehr","Optional: Standort auf Google Maps anzeigen"],"password-generator":["Stellen Sie die gewünschte Passwortlänge ein","Wählen Sie aus, welche Zeichentypen enthalten sein sollen","Klicken Sie auf „Generieren“ und kopieren Sie Ihr sicheres Passwort"],"base64-tool":["Geben Sie Ihren Text ein oder fügen Sie eine Base64-Zeichenkette ein","Wählen Sie zwischen Kodierungs- oder Dekodierungsmodus","Kopieren Sie das Ergebnis in die Zwischenablage"],"uuid-generator":["Legen Sie die Anzahl der zu generierenden UUIDs fest","Wählen Sie Groß- oder Kleinschreibung","Klicken Sie auf „Generieren“ und kopieren Sie einzelne oder alle UUIDs"],"timestamp-converter":["Sehen Sie den aktuellen Unix-Zeitstempel in Echtzeit","Geben Sie einen Zeitstempel ein, um ihn in ein Datum umzuwandeln","Oder wählen Sie ein Datum, um dessen Unix-Zeitstempel zu erhalten"],"lorem-generator":["Legen Sie die Anzahl der zu generierenden Wörter fest","Aktivieren Sie die Option „Mit Lorem ipsum beginnen“","Klicken Sie auf „Generieren“ und kopieren Sie den Platzhaltertext"],"case-converter":["Fügen Sie Ihren Text im Eingabebereich ein oder tippen Sie ihn ein","Wählen Sie den gewünschten Schreibstil aus den Optionen aus","Kopieren Sie das konvertierte Ergebnis"],"color-picker":["Verwenden Sie die Farbauswahl, um eine Farbe auszuwählen","Sehen Sie HEX-, RGB- und HSL-Werte sofort","Kopieren Sie jedes Format mit einem Klick"],"markdown-preview":["Schreiben Sie Ihr Markdown auf der linken Seite","Sehen Sie die Live-Vorschau auf der rechten Seite","Unterstützt Überschriften, Fett, Kursiv, Code und Links"]};
const faq$1 = {"q1":"Ist SLIT.IO sicher zu verwenden?","a1":"Ja, es ist zu 100 % sicher. Alle Dateien und Daten werden lokal in Ihrem Browser verarbeitet. Nichts wird an unsere Server gesendet.","q2":"Muss ich dafür bezahlen?","a2":"Nein, alle Werkzeuge sind kostenlos und werbefrei. Das Projekt wird durch Spenden der Community finanziert.","q3":"Funktioniert es offline?","a3":"Ja! Dank PWA-Technologie funktionieren die meisten Werkzeuge nach dem ersten Zugriff auch ohne Internetverbindung."};
const tools$2 = /* #__PURE__ */ JSON.parse("{\"background-remover\":{\"title\":\"Kostenloser Online-Bildhintergrundentferner - 100% automatisch\",\"description\":\"Hintergründe von Fotos sofort mit KI entfernen. Hohe Qualität, kostenlos und ohne Registrierung. Verarbeitung erfolgt zu 100% in Ihrem Browser.\",\"icon\":\"🖼️\",\"features\":[\"Lokale KI-Verarbeitung (ONNX Runtime)\",\"Erhält die ursprüngliche Bildauflösung\",\"Volle Privatsphäre: Fotos verlassen Ihren PC nicht\",\"Export als transparentes PNG\"],\"faq\":[{\"q\":\"Ist der Hintergrundentferner kostenlos?\",\"a\":\"Ja, SLIT.IO bietet eine komplett kostenlose und unbegrenzte Hintergrundentfernung ohne versteckte Gebühren oder Wasserzeichen.\"},{\"q\":\"Werden meine Fotos an einen Server gesendet?\",\"a\":\"Nein. Im Gegensatz zu anderen Seiten läuft unsere KI direkt in Ihrem Browser. Ihre Bilder verlassen Ihr Gerät nie.\"},{\"q\":\"Gibt es eine Größenbeschränkung für Bilder?\",\"a\":\"Wir setzen keine strengen Grenzen, aber die Leistung hängt von Ihrer Hardware ab, da die Verarbeitung lokal erfolgt.\"}]},\"file-decompressor\":{\"title\":\"Kostenloser Online-ZIP- und TAR-Dateiextraktor\",\"description\":\"Entpacken Sie ZIP- und TAR-Dateien direkt und sicher in Ihrem Browser. Dateien online entpacken ohne Softwareinstallation, mit 100% Privatsphäre.\",\"icon\":\"📦\",\"features\":[\"Unterstützung für .zip- und .tar-Formate\",\"Einzelne Dateien extrahieren\",\"100% lokale Verarbeitung (kein Upload)\",\"Vorschau des Paketinhalts\"],\"faq\":[{\"q\":\"Kann ich große Dateien entpacken?\",\"a\":\"Ja, solange Ihr Browser genügend Speicher hat. SLIT.IO verarbeitet alles lokal, daher gibt es keine Upload-Limits.\"},{\"q\":\"Unterstützt die Seite passwortgeschützte Dateien?\",\"a\":\"Derzeit unterstützen wir die Standard-ZIP- und TAR-Extraktion. Passwortunterstützung steht auf unserer Roadmap.\"}]},\"media-compressor\":{\"title\":\"Online-Video- und Bildkompressor - Ohne Qualitätsverlust\",\"description\":\"Reduzieren Sie die Größe von MP4-Videos und PNG/JPG/WEBP-Bildern bei hochwertiger Qualität. Kostenloser Online-Medienkompressor mit Fokus auf Privatsphäre.\",\"icon\":\"🗜️\",\"features\":[\"Videokomprimierung über FFmpeg WASM\",\"Benutzerdefinierte Qualitätsanpassung\",\"Volle Privatsphäre: lokale Medienverarbeitung\",\"Unterstützung für MP4, WebM, PNG, JPG und WEBP\"],\"faq\":[{\"q\":\"Sinkt die Videoqualität deutlich?\",\"a\":\"Sie haben die volle Kontrolle über den Qualitätsgrad. Unser Tool sucht das beste Gleichgewicht zwischen Größe und Klarheit.\"},{\"q\":\"Wie lange dauert die Komprimierung?\",\"a\":\"Das hängt von der Verarbeitungsleistung Ihres Geräts ab, da wir lokale Hardware verwenden, um Ihre Privatsphäre zu schützen.\"}]},\"file-encryptor\":{\"title\":\"Sichere AES-256-Dateiverschlüsselung online\",\"description\":\"Schützen Sie Ihre Dateien mit AES-256-Bit-Verschlüsselung direkt im Browser. Verschlüsseln und entschlüsseln Sie Dateien lokal mit einem Passwort sicher.\",\"icon\":\"🔒\",\"features\":[\"256-Bit AES-GCM-Algorithmus\",\"Sichere Schlüsselableitung (PBKDF2)\",\"Lokale Verarbeitung über Web Crypto API\",\"Funktioniert nach dem Laden vollständig offline\"],\"faq\":[{\"q\":\"Speichert SLIT.IO mein Passwort?\",\"a\":\"Niemals. Ihr Passwort und Ihre Dateien verlassen Ihren Computer nie. Wenn Sie Ihr Passwort vergessen, können wir Ihre Daten nicht wiederherstellen.\"},{\"q\":\"Ist es sicher für sensible Dateien?\",\"a\":\"Ja, weil Sie nichts „senden“. Die Verschlüsselung erfolgt in Ihrem Browser. Es ist wie die Verwendung lokaler Software, aber ohne etwas installieren zu müssen.\"}]},\"hash-generator\":{\"title\":\"Sicherer Online-SHA-256-Hash-Generator\",\"description\":\"Generieren Sie SHA-256-Hashes für beliebigen Text oder Dateien. Überprüfen Sie die Dateiintegrität online kostenlos mit 100% lokaler Verarbeitung.\",\"icon\":\"🔢\",\"features\":[\"Sofortige Hashes für Text und Dateien\",\"Integrierter Hash-Vergleich\",\"Volle Privatsphäre über Web Crypto API\",\"Aufgeräumte und einfach zu bedienende Oberfläche\"],\"faq\":[{\"q\":\"Was ist ein SHA-256-Hash?\",\"a\":\"Es ist eine eindeutige digitale Signatur für Ihre Daten. Wenn sich auch nur ein Bit in der Datei ändert, ist der Hash völlig anders.\"},{\"q\":\"Kann ich Hashes für große Dateien generieren?\",\"a\":\"Ja, unser Tool verarbeitet Dateien lokal in Blöcken, sodass Sie auch Dateien von mehreren GB sicher überprüfen können.\"}]},\"file-compressor\":{\"title\":\"Kostenloser Online-ZIP-Dateikompressor\",\"description\":\"Erstellen Sie ZIP-Dateien aus mehreren Dateien einfach und sicher. Komprimieren Sie Dateien online, ohne Ihre Daten in die Cloud zu senden.\",\"icon\":\"📁\",\"features\":[\"ZIP-Paketierung in Echtzeit\",\"Hocheffiziente DEFLATE-Komprimierung\",\"Keine Grenzen bei der Anzahl der Dateien\",\"Volle Privatsphäre: lokale Dateiverarbeitung\"],\"faq\":[{\"q\":\"Gibt es eine Dateibegrenzung für ZIP?\",\"a\":\"Wir setzen keine Grenzen. Die einzige Grenze ist der Speicher und die Verarbeitungskapazität Ihres Geräts.\"}]},\"word-counter\":{\"title\":\"Kostenloser Online-Wörter- und Zeichenzähler\",\"description\":\"Zählen Sie Wörter, Zeichen, Sätze und Absätze in Echtzeit. Analysieren Sie Lese- und Sprechzeit für Ihren Text kostenlos.\",\"icon\":\"📝\",\"features\":[\"Zählung in Echtzeit\",\"Schätzung von Lese- und Sprechzeit\",\"Detaillierte Absatzstatistiken\",\"Sofortige lokale Verarbeitung\"],\"faq\":[{\"q\":\"Wird mein Text gespeichert?\",\"a\":\"Nein. Die gesamte Textverarbeitung erfolgt im Speicher Ihres Browsers und wird beim Schließen der Seite verworfen.\"}]},\"file-converter\":{\"title\":\"Kostenloser Online-Dateikonverter - Bild, PDF und JSON\",\"description\":\"Konvertieren Sie Bilder, PDFs, JSON und CSV direkt in Ihrem Browser. Schneller, sicherer Dateikonverter ohne Cloud-Upload.\",\"icon\":\"🔄\",\"features\":[\"Konvertierung zwischen Bildformaten (PNG, JPG, WEBP)\",\"PDF-Seiten als Bilder extrahieren\",\"JSON-zu-CSV-Konverter und umgekehrt\",\"Lokale Verarbeitung über Canvas und PDF.js\"],\"faq\":[{\"q\":\"Kann ich PDF in Word konvertieren?\",\"a\":\"Derzeit konzentrieren wir uns auf visuelle und Datenkonvertierungen. Weitere Formate kommen bald!\"}]},\"image-resizer\":{\"title\":\"Kostenloser Online-Bildgrößenänderer\",\"description\":\"Ändern Sie die Abmessungen Ihrer Bilder ohne Qualitätsverlust. Ändern Sie Fotos online sicher und schnell mit lokaler Verarbeitung.\",\"icon\":\"📏\",\"features\":[\"Größenänderung nach Breite und Höhe\",\"Seitenverhältnis beibehalten\",\"Verarbeitung über Canvas API\",\"Garantierte Privatsphäre: Fotos verlassen Ihren PC nicht\"],\"faq\":[{\"q\":\"Verliert das Bild bei der Größenänderung an Qualität?\",\"a\":\"Wir verwenden Interpolationsalgorithmen des Browsers, um sicherzustellen, dass das Bild in den neuen Abmessungen scharf bleibt.\"}]},\"json-formatter\":{\"title\":\"Online-JSON-Formatter und -Validator\",\"description\":\"Validieren und formatieren Sie Ihren JSON-Code sofort. Kostenloses Online-Werkzeug für Entwickler mit Fokus auf Geschwindigkeit und Privatsphäre.\",\"icon\":\"{}\",\"features\":[\"Sofortiges Verschönern\",\"JSON-Minimierung\",\"Echtzeit-Syntaxvalidierung\",\"Sichere lokale Verarbeitung\"],\"faq\":[{\"q\":\"Ist es sicher, Produktionsdaten hier einzufügen?\",\"a\":\"Ja. Im Gegensatz zu anderen Formatern sendet SLIT.IO Ihre Daten nicht an einen Server. Die Verarbeitung erfolgt zu 100% auf Ihrem Computer.\"}]},\"qr-generator\":{\"title\":\"Kostenloser und anpassbarer Online-QR-Code-Generator\",\"description\":\"Erstellen Sie QR-Codes für Links, Text oder Wi-Fi. Generieren Sie Ihren QR-Code sofort mit voller Privatsphäre und ohne Tracking.\",\"icon\":\"📱\",\"features\":[\"Sofortige QR-Code-Generierung\",\"Hochauflösender PNG-Download\",\"Kein Ablauf: Ihre Codes halten ewig\",\"Volle Privatsphäre: kein Datentracking\"],\"faq\":[{\"q\":\"Laufen die QR-Codes ab?\",\"a\":\"Nein. Die generierten Codes sind statisch und funktionieren ewig, ohne Gebühren oder Weiterleitungen.\"}]},\"exif-extractor\":{\"title\":\"Online-EXIF-Metadatenleser - Foto-GPS anzeigen\",\"description\":\"Extrahieren Sie versteckte Informationen aus Ihren Fotos wie GPS-Koordinaten, Kameramodell und Datum. Sehen Sie EXIF-Metadaten mit voller Privatsphäre.\",\"icon\":\"ℹ️\",\"features\":[\"GPS-Koordinaten auf Karten anzeigen\",\"Technische Kameradaten (ISO, Fokus usw.)\",\"Volle Privatsphäre: lokales Lesen von Metadaten\",\"Unterstützung für JPEG, HEIC und mehr\"],\"faq\":[{\"q\":\"Wie entferne ich Metadaten?\",\"a\":\"Durch die Verwendung unseres Medienkompressors werden sensible Metadaten zu Ihrem Schutz automatisch entfernt.\"}]},\"password-generator\":{\"title\":\"Kostenloser Online-Passwortgenerator - Stark & sicher\",\"description\":\"Generieren Sie sofort starke, zufällige Passwörter. Kontrollieren Sie Länge, Großbuchstaben, Kleinbuchstaben, Zahlen und Symbole. Alles wird in Ihrem Browser generiert.\",\"icon\":\"🔑\",\"features\":[\"Kryptographisch sichere Zufallsgenerierung\",\"Anpassbare Länge (8-64 Zeichen)\",\"Großbuchstaben, Zahlen, Symbole ein-/ausschließen\",\"Sofortige Stärkeanzeige\"],\"faq\":[{\"q\":\"Sind generierte Passwörter sicher?\",\"a\":\"Ja. Passwörter werden mit crypto.getRandomValues() generiert, das den kryptographischen Zufallsgenerator des Betriebssystems verwendet.\"}]},\"base64-tool\":{\"title\":\"Kostenloser Online-Base64-Encoder & -Decoder\",\"description\":\"Kodieren Sie Text in Base64 oder dekodieren Sie Base64 in Text sofort. Unterstützt volles Unicode einschließlich Emoji. Alle Verarbeitung läuft lokal in Ihrem Browser.\",\"icon\":\"🔐\",\"features\":[\"Base64 kodieren und dekodieren\",\"Volle Unicode-Unterstützung einschließlich Emoji\",\"Sofortige Konvertierung\",\"100% clientseitige Verarbeitung\"],\"faq\":[{\"q\":\"Was ist Base64?\",\"a\":\"Base64 ist ein Kodierungsschema, das Binärdaten als ASCII-Text darstellt und häufig zum Einbetten von Daten in URLs und E-Mails verwendet wird.\"}]},\"uuid-generator\":{\"title\":\"Kostenloser Online-UUID-v4-Generator\",\"description\":\"Generieren Sie UUID v4 (zufällig) sofort. Wählen Sie Groß- oder Kleinschreibung, generieren Sie mehrere UUIDs auf einmal. Alle Verarbeitung ist lokal und privat.\",\"icon\":\"🆔\",\"features\":[\"UUID v4 generieren (kryptographisch zufällig)\",\"Groß-/Kleinschreibung-Option\",\"Bis zu 100 UUIDs auf einmal generieren\",\"Kopieren mit einem Klick in die Zwischenablage\"],\"faq\":[{\"q\":\"Was ist eine UUID?\",\"a\":\"Eine UUID (Universally Unique Identifier) ist ein 128-Bit-Identifikator, der zur eindeutigen Identifizierung von Informationen in Computersystemen verwendet wird.\"}]},\"timestamp-converter\":{\"title\":\"Kostenloser Online-Unix-Zeitstempel-Konverter\",\"description\":\"Konvertieren Sie sofort zwischen Unix-Zeitstempeln und menschenlesbaren Daten. Aktueller Zeitstempel in Echtzeit. Alle Verarbeitung ist lokal.\",\"icon\":\"⏱️\",\"features\":[\"Aktueller Unix-Zeitstempel in Echtzeit\",\"Zeitstempel-zu-Datum-Konvertierung\",\"Datum-zu-Zeitstempel-Konvertierung\",\"Sofortige Ergebnisse, kein Upload\"],\"faq\":[{\"q\":\"Was ist ein Unix-Zeitstempel?\",\"a\":\"Ein Unix-Zeitstempel ist die Anzahl der Sekunden seit dem 1. Januar 1970 (UTC), auch bekannt als Unix-Epoche.\"}]},\"lorem-generator\":{\"title\":\"Kostenloser Online-Lorem-Ipsum-Generator\",\"description\":\"Generieren Sie sofort Platzhaltertext. Wählen Sie die Anzahl der Wörter. Perfekt für Designtemplate und Layouttests.\",\"icon\":\"📄\",\"features\":[\"Benutzerdefinierte Wortanzahl (10-5000)\",\"Option zum Starten mit „Lorem ipsum“\",\"Sofortige Generierung\",\"Kopieren mit einem Klick\"],\"faq\":[{\"q\":\"Was ist Lorem Ipsum?\",\"a\":\"Lorem Ipsum ist ein Platzhaltertext, der häufig in der Design- und Druckindustrie verwendet wird, um die visuelle Form eines Dokuments zu demonstrieren.\"}]},\"case-converter\":{\"title\":\"Kostenloser Online-Textschreibstil-Konverter\",\"description\":\"Konvertieren Sie Text in GROSSBUCHSTABEN, kleinbuchstaben, camelCase, snake_case, kebab-case, PascalCase und mehr. Sofortige Konvertierung in Ihrem Browser.\",\"icon\":\"🔤\",\"features\":[\"8 Schreibstile: lower, upper, title, sentence, camel, snake, kebab, pascal\",\"Sofortige Konvertierung\",\"Kopieren mit einem Klick\",\"Funktioniert mit jedem Text\"],\"faq\":[{\"q\":\"Was ist camelCase?\",\"a\":\"camelCase ist eine Namenskonvention, bei der jedes Wort mit einem Großbuchstaben beginnt, außer dem ersten Wort, wie z. B. „meinVariablenname“.\"}]},\"color-picker\":{\"title\":\"Kostenloser Online-Farbwähler - HEX, RGB, HSL\",\"description\":\"Wählen Sie eine Farbe und sehen Sie sofort deren HEX-, RGB- und HSL-Werte. Visuelle Farbvorschau. Alle Verarbeitung läuft lokal in Ihrem Browser.\",\"icon\":\"🎨\",\"features\":[\"Nativer Farbwähler\",\"HEX-, RGB-, HSL-Konvertierung\",\"Live-Farbvorschau\",\"Werte mit einem Klick kopieren\"],\"faq\":[{\"q\":\"Was ist HEX-Farbe?\",\"a\":\"HEX-Farbe ist eine 6-stellige hexadezimale Zahl, die RGB-Werte darstellt, wie z. B. #6b21a8 für Lila.\"}]},\"markdown-preview\":{\"title\":\"Kostenloser Online-Markdown-Vorschau-Editor\",\"description\":\"Schreiben Sie Markdown auf der linken Seite, sehen Sie die gerenderte Vorschau auf der rechten Seite. Unterstützt Überschriften, Fett, Kursiv, Code, Links und Listen. Alles in Ihrem Browser.\",\"icon\":\"📑\",\"features\":[\"Live-Vorschau\",\"Unterstützt Überschriften, Fett, Kursiv, Code\",\"Unterstützung für Links und Listen\",\"Editor und Vorschau nebeneinander\"],\"faq\":[{\"q\":\"Was ist Markdown?\",\"a\":\"Markdown ist eine leichtgewichtige Auszeichnungssprache zur Formatierung von Klartext, häufig verwendet für Dokumentation, READMEs und Foren.\"}]},\"jwt-decoder\":{\"title\":\"JWT-Decoder\",\"description\":\"Dekodieren und inspizieren Sie JSON Web Tokens (JWT) sofort in Ihrem Browser.\",\"icon\":\"🔑\",\"features\":[\"Dekodiert JWT-Tokens sofort\",\"Zeigt Header, Payload und Signatur\",\"Formatiert Daten automatisch\",\"100% clientseitig\"],\"faq\":[{\"q\":\"Was ist ein JWT?\",\"a\":\"JSON Web Token ist ein kompaktes, URL-sicheres Mittel, Ansprüche zwischen zwei Parteien darzustellen.\"},{\"q\":\"Werden meine Daten an einen Server gesendet?\",\"a\":\"Nein. Alles wird lokal im Browser dekodiert.\"}]},\"regex-tester\":{\"title\":\"Regex-Tester\",\"description\":\"Testen Sie reguläre Ausdrücke sofort mit Live-Matching und Hervorhebung.\",\"icon\":\"🔍\",\"features\":[\"Live-Matching mit Hervorhebung\",\"Unterstützt g, i, m, s Flags\",\"Zeigt Gruppen und Indizes\",\"Fehleranzeige für ungültige Muster\"],\"faq\":[{\"q\":\"Welche Regex-Syntax wird unterstützt?\",\"a\":\"Vollständige JavaScript-Regex-Syntax inklusive Capture-Gruppen.\"},{\"q\":\"Werden Übereinstimmungen hervorgehoben?\",\"a\":\"Ja, alle Übereinstimmungen werden gelb hervorgehoben.\"}]},\"text-diff\":{\"title\":\"Text-Diff-Vergleich\",\"description\":\"Vergleichen Sie zwei Texte nebeneinander mit farbcodierten Unterschieden.\",\"icon\":\"📊\",\"features\":[\"Nebeneinander-Vergleich\",\"Farbcodierte Änderungen\",\"JSON Auto-Format Option\",\"Panel mit einem Klick tauschen\"],\"faq\":[{\"q\":\"Wie funktioniert der Algorithmus?\",\"a\":\"Verwendet den LCS-Algorithmus zur Minimaledition.\"},{\"q\":\"Kann ich JSON vergleichen?\",\"a\":\"Ja, verwenden Sie die Formatieren-Schaltfläche.\"}]}}");
const blog$1 = {"title":"Blog","description":"Artikel über Privatsphäre, clientseitige Verarbeitung und Webentwicklungswerkzeuge.","backToList":"Zurück zu allen Artikeln","readMore":"Weiterlesen","minRead":"Min. Lesezeit","minutesShort":"Min."};
const footer$1 = {"rights":"Alle Rechte vorbehalten.","navigation":"Navigation","community":"Community","supportTitle":"Unterstützen Sie uns","supportText":"Gefällt Ihnen SLIT.IO? Erwägen Sie, das Projekt zu unterstützen!","tools":"Werkzeuge","feedback":"Feedback","about":"Über uns","privacy":"Datenschutz"};
const theme$1 = {"toggle":"Design wechseln"};
const search$1 = {"clear":"Suche löschen","noResultsFeedback":"Finden Sie kein Werkzeug? Schlagen Sie eines vor!","suggestTool":"Werkzeug vorschlagen"};
const recentTools$1 = {"title":"Kürzlich verwendet"};
const feedbackPage$1 = {"title":"Hinterlassen Sie Ihr Feedback","description":"Ihre Meinung ist uns sehr wichtig! Verwenden Sie das untenstehende Formular, um neue Werkzeuge vorzuschlagen, Probleme zu melden oder uns einfach Ihr Lieblingswerkzeug zu verraten.","thanks":"Wir schätzen Ihre Zeit und Ihren Beitrag!","sendAnother":"Weiteres senden"};
const supportPage$1 = {"title":"SLIT.IO unterstützen","description":"SLIT.IO ist ein unabhängiges Projekt, das mit dem Ziel betrieben wird, nützliche, kostenlose und datenschutzkonforme Werkzeuge bereitzustellen. Wenn Sie diese Seite nützlich finden, erwägen Sie bitte eine kleine Spende. Ihre Hilfe ist essenziell, um Wartungskosten zu decken und neue Funktionen zu entwickeln!"};
const toolPage$1 = {"faq":"Häufig gestellte Fragen","related":"Verwandte Werkzeuge","howToUse":"Anleitung","whyChoose":"Warum SLIT.IO wählen","step1":"Schritt 1","step2":"Schritt 2","step3":"Schritt 3","whyLocal":"100% lokale Verarbeitung","whyLocalDesc":"Ihre Dateien verlassen Ihren Browser nie. Alles wird lokal mit JavaScript und WebAssembly verarbeitet.","whyFree":"Komplett kostenlos","whyFreeDesc":"Keine versteckten Gebühren, keine Wasserzeichen, keine Registrierung erforderlich. Alle Werkzeuge sind zu 100% kostenlos.","whyPrivacy":"Datenschutz an erster Stelle","whyPrivacyDesc":"Keine Datenerfassung, keine Tracking-Cookies, keine serverseitige Verarbeitung. Ihre Privatsphäre ist garantiert.","supportCta":"Gefällt Ihnen dieses Werkzeug? Erwägen Sie, das Projekt zu unterstützen, damit es kostenlos und werbefrei bleibt.","supportButton":"Projekt unterstützen"};
const components$1 = /* #__PURE__ */ JSON.parse("{\"jsonFormatter\":{\"placeholder\":\"Fügen Sie Ihr JSON hier ein...\",\"format\":\"JSON formatieren\",\"minify\":\"JSON minimieren\",\"validate\":\"JSON validieren\",\"invalid\":\"Ungültiges JSON!\",\"valid\":\"Gültiges JSON!\",\"clear\":\"Löschen\",\"copy\":\"Kopieren\",\"copied\":\"Kopiert!\"},\"qrGenerator\":{\"placeholder\":\"URL oder Text für QR-Code eingeben...\",\"download\":\"QR-Code herunterladen\",\"error\":\"Fehler beim Generieren des QR-Codes\",\"preview\":\"QR-Code-Vorschau\"},\"exifExtractor\":{\"selectImage\":\"Foto auswählen\",\"noExif\":\"Keine EXIF-Metadaten in diesem Bild gefunden.\",\"basicInfo\":\"Grundlegende Informationen\",\"cameraSettings\":\"Kameraeinstellungen\",\"location\":\"Standort\",\"make\":\"Hersteller\",\"model\":\"Modell\",\"software\":\"Software\",\"dateTime\":\"Datum/Uhrzeit\",\"exposure\":\"Belichtung\",\"aperture\":\"Blende\",\"iso\":\"ISO\",\"focalLength\":\"Brennweite\",\"gps\":\"GPS-Koordinaten\",\"readingMetadata\":\"Metadaten werden gelesen...\",\"viewOnMaps\":\"Auf Google Maps anzeigen\",\"noGps\":\"Keine GPS-Koordinaten gefunden\",\"altPreview\":\"Fotovorschau\",\"errorParsing\":\"Fehler beim Lesen der EXIF-Daten\",\"showAllTags\":\"Alle Rohdaten anzeigen\",\"hideAllTags\":\"Rohdaten ausblenden\"},\"loading\":{\"message\":\"Werkzeug wird geladen...\",\"error\":\"Fehler: Werkzeug mit ID „{id}“ wurde nicht gefunden oder ist nicht implementiert.\",\"fallbackError\":\"Beim Laden dieses Werkzeugs ist ein Fehler aufgetreten. Bitte versuchen Sie, die Seite neu zu laden.\",\"genericPhrases\":[\"Einen Moment bitte, Magie passiert...\",\"Ihre Dateien werden verarbeitet...\",\"Fast geschafft! Wir trinken gerade einen Kaffee während der Verarbeitung...\",\"Wir geben unser Bestes, damit alles perfekt wird.\",\"Nur einen Moment...\",\"Wir geben unser Bestes!\",\"Pixel werden gezählt... es sind eine Menge!\",\"Komprimieren, verschlüsseln, konvertieren... puh!\",\"Ihre Dateien sind in guten Händen.\"]},\"fileCompressor\":{\"selectFiles\":\"Dateien auswählen\",\"filesSelected\":\"Datei(en) ausgewählt\",\"compressButton\":\"Komprimieren\",\"compressing\":\"Dateien werden komprimiert...\",\"selectedFilesTitle\":\"Ausgewählte Dateien:\",\"compressedFileReadyTitle\":\"Komprimierte Datei bereit!\",\"download\":\"Herunterladen\",\"downloadNameZip\":\"dateien.zip\",\"downloadNameTar\":\"dateien.tar\",\"errorNoFiles\":\"Bitte wählen Sie mindestens eine Datei zum Komprimieren aus.\",\"dragAndDrop\":\"Dateien per Drag-and-Drop hierher ziehen\",\"clear\":\"Löschen\",\"outputFormat\":\"Ausgabeformat\",\"errorCompressing\":\"Beim Komprimieren der Dateien ist ein Fehler aufgetreten:\"},\"mediaCompressor\":{\"selectImage\":\"Bild oder Video auswählen\",\"quality\":\"Qualität\",\"compressButton\":\"Bild komprimieren\",\"compressVideoButton\":\"Video komprimieren\",\"processing\":\"Medien werden komprimiert...\",\"original\":\"Original\",\"compressed\":\"Komprimiert\",\"reduction\":\"Reduzierung\",\"waiting\":\"Warten auf Komprimierung...\",\"errorInvalidFile\":\"Bitte wählen Sie eine gültige Bilddatei (JPEG, PNG, WEBP) oder Videodatei (MP4, WebM, OGG) aus.\",\"errorCanvas\":\"Canvas-Kontext konnte nicht abgerufen werden.\",\"dragAndDrop\":\"Bild oder Video per Drag-and-Drop hierher ziehen\",\"selectAnother\":\"Andere Datei auswählen\",\"downloadPrefix\":\"komprimiert\",\"download\":\"Herunterladen\",\"errorWorker\":\"Fehler beim Laden des Medienprozessors. Bitte versuchen Sie es erneut.\",\"errorLoadFFmpeg\":\"Fehler beim Laden des Videoprozessors. Bitte versuchen Sie es erneut.\",\"errorCompressVideo\":\"Fehler bei der Videokomprimierung. Bitte versuchen Sie es erneut.\",\"estimated\":\"Geschätzt\"},\"fileConverter\":{\"selectFile\":\"Datei auswählen\",\"convertTo\":\"Konvertieren in:\",\"convert\":\"Konvertieren\",\"converting\":\"Datei wird konvertiert...\",\"download\":\"Herunterladen\",\"original\":\"Original\",\"converted\":\"Konvertiert\",\"waiting\":\"Warten auf Konvertierung...\",\"errorInvalidFile\":\"Bitte wählen Sie eine gültige Datei aus (Bild, PDF, JSON, CSV).\",\"errorCanvas\":\"Canvas-Kontext konnte nicht abgerufen werden.\",\"errorConversionFailed\":\"Konvertierung fehlgeschlagen. Bitte versuchen Sie es erneut.\",\"errorConversion\":\"Fehler bei der Konvertierung:\",\"errorInvalidJson\":\"Ungültiges oder leeres JSON. Stellen Sie sicher, dass es sich um ein Array von Objekten handelt.\",\"errorParsingJson\":\"Fehler beim Lesen von JSON. Überprüfen Sie die Syntax.\",\"errorInvalidCsv\":\"Ungültiges oder leeres CSV. Stellen Sie sicher, dass es Header und Daten enthält.\",\"errorParsingCsv\":\"Fehler beim Lesen von CSV. Überprüfen Sie die Syntax.\",\"noPreview\":\"Keine Vorschau\"},\"fileEncryptor\":{\"encrypt\":\"Datei verschlüsseln\",\"decrypt\":\"Datei entschlüsseln\",\"passwordPlaceholder\":\"Geben Sie Ihr geheimes Passwort ein\",\"processing\":\"Verarbeitung...\",\"encryptButton\":\"Datei verschlüsseln\",\"decryptButton\":\"Datei entschlüsseln\",\"result\":\"Ergebnis:\",\"errorFillFile\":\"Bitte wählen Sie eine Datei aus und geben Sie das Passwort ein.\",\"errorFillEncryptedFile\":\"Bitte wählen Sie eine verschlüsselte Datei aus und geben Sie das Passwort ein.\",\"errorDecrypt\":\"Fehler bei der Entschlüsselung. Überprüfen Sie das Passwort oder die verschlüsselte Datei.\",\"errorEncrypt\":\"Fehler bei der Verschlüsselung. Bitte versuchen Sie es erneut.\",\"errorCryptoNotAvailable\":\"Kryptografiefunktionen sind in diesem Browser oder Kontext nicht verfügbar. Bitte stellen Sie sicher, dass Sie einen modernen Browser über HTTPS verwenden.\",\"dragAndDrop\":\"Datei per Drag-and-Drop hierher ziehen\",\"selectFile\":\"Datei auswählen\",\"download\":\"Herunterladen\",\"passwordStrength\":\"Passwortstärke\",\"strengthWeak\":\"Schwach\",\"strengthMedium\":\"Mittel\",\"strengthStrong\":\"Stark\",\"strengthVeryStrong\":\"Sehr stark\"},\"passwordGenerator\":{\"placeholder\":\"Klicken Sie auf „Generieren“, um ein Passwort zu erstellen\",\"generate\":\"Passwort generieren\",\"length\":\"Länge\",\"uppercase\":\"Großbuchstaben (A-Z)\",\"lowercase\":\"Kleinbuchstaben (a-z)\",\"numbers\":\"Zahlen (0-9)\",\"symbols\":\"Symbole (!@#$...)\",\"copied\":\"Kopiert!\",\"outputLabel\":\"Generiertes Passwort\",\"noCharset\":\"Wählen Sie mindestens einen Zeichentyp aus\",\"strength\":{\"weak\":\"Schwach\",\"medium\":\"Mittel\",\"strong\":\"Stark\"}},\"base64\":{\"encode\":\"Kodieren\",\"decode\":\"Dekodieren\",\"inputLabel\":\"Eingabetext\",\"inputPlaceholder\":\"Text zum Kodieren eingeben...\",\"inputPlaceholderDecode\":\"Base64-Zeichenkette zum Dekodieren eingeben...\",\"encodeButton\":\"In Base64 kodieren\",\"decodeButton\":\"Aus Base64 dekodieren\",\"result\":\"Ergebnis\",\"copy\":\"Kopieren\",\"copied\":\"Kopiert!\",\"error\":\"Ungültige Eingabe. Bitte überprüfen Sie Ihren Text.\"},\"uuid\":{\"count\":\"Anzahl\",\"uppercase\":\"Großbuchstaben\",\"generate\":\"Generieren\",\"copyAll\":\"Alle kopieren\",\"copied\":\"Kopiert!\",\"copiedAll\":\"Alle UUIDs kopiert!\"},\"timestamp\":{\"current\":\"Aktueller Unix-Zeitstempel\",\"tsToDate\":\"Zeitstempel → Datum\",\"tsPlaceholder\":\"Unix-Zeitstempel eingeben...\",\"dateToTs\":\"Datum → Zeitstempel\",\"invalidTimestamp\":\"Ungültiger Zeitstempel\",\"invalidDate\":\"Ungültiges Datum\",\"copied\":\"Kopiert!\"},\"lorem\":{\"wordCount\":\"Wortanzahl\",\"startLorem\":\"Mit „Lorem ipsum“ beginnen\",\"generate\":\"Generieren\",\"copy\":\"Kopieren\",\"copied\":\"Kopiert!\",\"charCount\":\"Zeichen\"},\"caseConverter\":{\"inputLabel\":\"Eingabetext\",\"placeholder\":\"Text zum Konvertieren eingeben...\",\"result\":\"Ergebnis\",\"copy\":\"Kopieren\",\"copied\":\"Kopiert!\",\"cases\":{\"lowercase\":\"kleinbuchstaben\",\"uppercase\":\"GROSSBUCHSTABEN\",\"titlecase\":\"Titel Fall\",\"sentencecase\":\"Satzanfang groß\",\"camelcase\":\"camelCase\",\"snakecase\":\"snake_case\",\"kebabcase\":\"kebab-case\",\"pascalcase\":\"PascalCase\"}},\"colorPicker\":{\"pickerLabel\":\"Farbwähler\",\"preview\":\"Farbvorschau\",\"copied\":\"Kopiert!\"},\"markdown\":{\"input\":\"Markdown\",\"preview\":\"Vorschau\"},\"hashGenerator\":{\"placeholder\":\"Text zum Generieren eines SHA-256-Hashes eingeben...\",\"generating\":\"Generierung...\",\"generateButton\":\"Hash generieren\",\"generatedHash\":\"Generierter SHA-256-Hash:\",\"verifyOptional\":\"Hash überprüfen (optional):\",\"verifyPlaceholder\":\"Hash zum Vergleichen einfügen...\",\"match\":\"✅ Hashes stimmen überein!\",\"noMatch\":\"❌ Hashes stimmen NICHT überein!\",\"errorGeneratingHash\":\"Fehler beim Generieren des Hashes.\",\"errorCryptoNotAvailable\":\"Kryptografiefunktionen sind in diesem Browser oder Kontext nicht verfügbar. Bitte stellen Sie sicher, dass Sie einen modernen Browser über HTTPS verwenden.\",\"clear\":\"Löschen\",\"copy\":\"Kopieren\",\"copied\":\"Kopiert!\"},\"backgroundRemover\":{\"selectImage\":\"Bild auswählen\",\"processing\":\"Verarbeitung...\",\"original\":\"Original\",\"result\":\"Ergebnis\",\"waiting\":\"Warten auf Bild...\",\"resultHere\":\"Das Ergebnis erscheint hier.\",\"download\":\"Herunterladen\",\"errorProcessing\":\"Fehler: Die Bildverarbeitung hat kein gültiges Ergebnis geliefert.\",\"dragAndDrop\":\"Bild per Drag-and-Drop hierher ziehen\",\"selectAnother\":\"Anderes Bild auswählen\",\"errorInvalidFile\":\"Bitte wählen Sie eine gültige Bilddatei aus.\",\"altResult\":\"Bild mit entferntem Hintergrund\",\"downloadName\":\"ohne-hintergrund\",\"loadingPhrases\":[\"Geduld, die Magie passiert...\",\"Wir entfernen den Hintergrund, Pixel für Pixel!\",\"Fast geschafft! Wir trinken gerade einen Kaffee während der Verarbeitung...\",\"Keine Sorge, wir entfernen nicht Ihre gute Laune!\",\"Die Pixel werden gezählt... es sind eine Menge!\",\"Wir verarbeiten Ihr Bild schneller als der Blitz (fast)!\",\"Wir bereiten das Bild für Ihr nächstes großes Projekt vor.\",\"Bleiben Sie dran, wir geben Ihrem Foto ein neues Gewand.\",\"Ihr Hintergrund verschwindet gleich!\",\"Wir geben unser Bestes, um Ihr Bild perfekt zu machen.\"]},\"wordCounter\":{\"placeholder\":\"Fügen Sie Ihren Text hier ein...\",\"words\":\"Wörter\",\"characters\":\"Zeichen\",\"sentences\":\"Sätze\",\"paragraphs\":\"Absätze\",\"readingTime\":\"Lesezeit\",\"speakingTime\":\"Sprechzeit\",\"minutes\":\"Min.\",\"seconds\":\"Sek.\",\"clear\":\"Löschen\",\"copy\":\"Kopieren\",\"copied\":\"Kopiert!\"},\"fileDecompressor\":{\"readingArchive\":\"Archiv wird gelesen...\",\"selectArchive\":\"Archiv auswählen\",\"fileContents\":\"Dateiinhalt:\",\"fileName\":\"Dateiname\",\"size\":\"Größe\",\"action\":\"Aktion\",\"folder\":\"Ordner\",\"download\":\"Herunterladen\",\"errorInvalidArchive\":\"Bitte wählen Sie eine gültige .zip- oder .tar-Datei aus.\",\"errorReadingArchive\":\"Beim Lesen der Datei ist ein Fehler aufgetreten. Sie ist möglicherweise beschädigt oder kein unterstütztes Format.\",\"dragAndDrop\":\".zip- oder .tar-Datei per Drag-and-Drop hierher ziehen\",\"selectAnother\":\"Andere Datei auswählen\"},\"imageResizer\":{\"selectImage\":\"Bild auswählen\",\"dragAndDrop\":\"Bild per Drag-and-Drop hierher ziehen\",\"errorInvalidFile\":\"Bitte wählen Sie eine gültige Bilddatei aus.\",\"original\":\"Original\",\"resized\":\"Größe geändert\",\"waiting\":\"Warten auf Größenänderung...\",\"width\":\"Breite\",\"height\":\"Höhe\",\"resizeButton\":\"Bildgröße ändern\",\"resizing\":\"Bildgröße wird geändert...\",\"download\":\"Herunterladen\",\"errorDimensions\":\"Bitte geben Sie gültige Breite und Höhe ein.\",\"errorCanvas\":\"Canvas-Kontext konnte nicht abgerufen werden.\",\"errorLoadingImage\":\"Fehler beim Laden des Bildes.\",\"errorReadingFile\":\"Fehler beim Lesen der Datei.\"},\"feedbackForm\":{\"nameLabel\":\"Name\",\"namePlaceholder\":\"Ihr Name (optional)\",\"emailLabel\":\"E-Mail\",\"emailPlaceholder\":\"Ihre E-Mail (zur Kontaktaufnahme)\",\"messageLabel\":\"Nachricht\",\"messagePlaceholder\":\"Ihre Nachricht...\",\"submitButton\":\"Feedback senden\",\"sending\":\"Senden...\",\"successMessage\":\"Feedback erfolgreich gesendet! Vielen Dank.\",\"errorMessage\":\"Fehler beim Senden des Feedbacks. Bitte versuchen Sie es später erneut.\",\"successHeading\":\"Erfolgreich!\"},\"jwt\":{\"placeholder\":\"JWT-Token hier einfügen...\",\"decodeButton\":\"JWT Dekodieren\",\"paste\":\"Aus Zwischenablage einfügen\",\"copied\":\"In die Zwischenablage kopiert\",\"empty\":\"Bitte geben Sie ein JWT-Token ein\",\"invalid\":\"Ungültiges JWT-Format. 3 durch Punkte getrennte Teile erwartet.\",\"decodeError\":\"Dekodierung fehlgeschlagen. Überprüfen Sie das Format.\",\"copy\":\"Kopieren\"},\"regex\":{\"pattern\":\"Regex-Muster\",\"patternPlaceholder\":\"z.B. ^\\\\d{3}-\\\\d{4}$\",\"testString\":\"Testtext\",\"testPlaceholder\":\"Geben Sie Text zum Testen ein...\",\"result\":\"Übereinstimmungsergebnis\",\"matchDetails\":\"Übereinstimmungsdetails\",\"invalidPattern\":\"Ungültiges reguläres Ausdrucksmuster\",\"copied\":\"In die Zwischenablage kopiert\"},\"diff\":{\"left\":\"Original\",\"right\":\"Modifiziert\",\"leftPlaceholder\":\"Originaltext hier einfügen...\",\"rightPlaceholder\":\"Modifizierten Text hier einfügen...\",\"compare\":\"Vergleichen\",\"swap\":\"Tauschen\",\"clear\":\"Löschen\",\"formatJson\":\"JSON Formatieren\",\"formatted\":\"Text als JSON formatiert\",\"added\":\"hinzugefügt\",\"removed\":\"entfernt\",\"unchanged\":\"unverändert\"}}");
const privacyPage$1 = {"title":"Datenschutzerklärung","lastUpdated":"Zuletzt aktualisiert: Juli 2026","intro":"SLIT.IO basiert auf einem Fundament der Privatsphäre. Diese Erklärung beschreibt, wie wir mit Ihren Daten umgehen — oder genauer gesagt, wie wir es nicht tun.","section1Title":"1. Keine Datenerfassung","section1":"SLIT.IO erhebt, speichert oder übermittelt keine personenbezogenen Daten. Alle Werkzeuge verarbeiten Dateien und Text vollständig in Ihrem Browser mithilfe von clientseitigem JavaScript und WebAssembly. Keine Daten verlassen jemals Ihr Gerät.","section2Title":"2. Keine serverseitige Verarbeitung","section2":"Wenn Sie ein Werkzeug auf SLIT.IO verwenden — ob Komprimierung eines Bildes, Verschlüsselung einer Datei, Wörterzählen oder Hintergrundentfernung — die Verarbeitung erfolgt zu 100% lokal in Ihrem Webbrowser. Ihre Dateien werden nie auf einen Server hochgeladen.","section3Title":"3. Analyse","section3":"Wir verwenden Vercel Web Analytics und Speed Insights, die anonyme, aggregierte Seitenaufruf- und Leistungsmetriken (wie Seitenladezeit) erfassen. Diese Daten sind nicht persönlich und können nicht zur Identifizierung einzelner Nutzer verwendet werden. Für Analysezwecke werden keine Cookies gesetzt.","section4Title":"4. Cookies","section4":"SLIT.IO verwendet nur einen einzigen lokalen Speichereintrag, um Ihre Designpräferenz (heller/dunkler Modus) zu merken. Es werden keine Tracking-Cookies verwendet.","section5Title":"5. Drittanbieter-Dienste","section5":"Einige Werkzeuge laden Verarbeitungsmodelle (wie ONNX-Modelle zur Hintergrundentfernung) von Drittanbieter-CDNs herunter. Diese Downloads sind anonym — es werden keine persönlichen Daten gesendet. Keine anderen Drittanbieter-Dienste haben Zugriff auf Ihre Daten.","section6Title":"6. Kontakt","section6":"Wenn Sie Fragen zu dieser Datenschutzerklärung haben, erreichen Sie uns über das Feedbackformular."};
const aboutPage$1 = {"title":"Über SLIT.IO","description":"SLIT.IO ist eine offene Sammlung von Web-Werkzeugen, die vollständig in Ihrem Browser laufen. Schnell, sicher und privat.","missionTitle":"Unsere Mission","mission":"Kraftvolle, kostenlose und datenschutzkonforme Web-Werkzeuge bereitzustellen, die jeder verwenden kann, ohne Software zu installieren oder Konten anzulegen.","howTitle":"So funktioniert es","how":"Jedes Werkzeug nutzt moderne Web-Technologien — JavaScript, WebAssembly, Canvas und die Web Crypto API — um Ihre Dateien direkt in Ihrem Browser zu verarbeiten. Es wird nichts an einen Server gesendet.","openSourceTitle":"Open Source","openSource":"SLIT.IO ist Open Source. Sie können den Code einsehen, Probleme melden oder auf GitHub beitragen.","github":"Auf GitHub ansehen","feedbackTitle":"Kontakt aufnehmen","feedback":"Haben Sie einen Vorschlag, einen Fehler gefunden oder möchten Sie zusammenarbeiten? Wir würden uns freuen, von Ihnen zu hören."};
const notFound$1 = {"title":"Seite nicht gefunden - SLIT.IO","description":"Die gesuchte Seite existiert nicht.","heading":"404","message":"Seite nicht gefunden.","backHome":"Zurück zur Startseite"};
const supportFab$1 = {"openLabel":"Projekt unterstützen","title":"SLIT.IO unterstützen","description":"Helfen Sie uns, das Projekt kostenlos und werbefrei zu halten.","kofi":"Kauf mir einen Kaffee","pix":"PIX-Schlüssel kopieren","paypal":"PayPal","viewAll":"Alle Optionen anzeigen","copied":"Kopiert!"};
const homepage$1 = {"openSource":"Open Source auf GitHub","mitLicense":"MIT-Lizenz","clientSide":"100% Client-seitig","whyTitle":"Warum SLIT.IO?","ffmpegTitle":"FFmpeg im Browser","ffmpegDesc":"Videokompression mit FFmpeg, kompiliert zu WebAssembly. Verarbeiten Sie MP4, WebM und mehr ohne etwas hochzuladen.","aiTitle":"KI-Hintergrundentfernung","aiDesc":"Entfernen Sie Bildhintergründe mit ONNX Runtime KI-Modellen, die vollständig in Ihrem Browser laufen. Kein Server, kein Upload.","zeroTitle":"Keine Datenerfassung","zeroDesc":"Keine Konten, kein Tracking, keine Cookies. Alles läuft lokal mit Web Crypto API und modernen Browser-APIs.","techTitle":"Vertrauenswürdiger Technologie-Stack","videoProcessing":"Videoverarbeitung","aiInference":"KI-Inferenz","modernFramework":"Modernes Framework","feedbackTitle":"Haben Sie nicht gefunden, was Sie gesucht haben?","feedbackDesc":"Hinterlassen Sie bitte Ihr Feedback und Ihre Anfrage. Wir werden so schnell wie möglich antworten.","feedbackCta":"Feedback hinterlassen"};
const a11y$1 = {"tocTitle":"Inhaltsverzeichnis","close":"Schließen","languageSelector":"Sprachauswahl","switchTo":"Wechseln zu"};
const de = {
  site: site$1,
  home: home$1,
  nav: nav$1,
  categories: categories$1,
  donation: donation$1,
  privacyReport: privacyReport$1,
  howItWorks: howItWorks$1,
  howToUse: howToUse$1,
  faq: faq$1,
  tools: tools$2,
  blog: blog$1,
  footer: footer$1,
  theme: theme$1,
  search: search$1,
  recentTools: recentTools$1,
  feedbackPage: feedbackPage$1,
  supportPage: supportPage$1,
  toolPage: toolPage$1,
  components: components$1,
  privacyPage: privacyPage$1,
  aboutPage: aboutPage$1,
  notFound: notFound$1,
  supportFab: supportFab$1,
  homepage: homepage$1,
  a11y: a11y$1,
};

const site = {"title":"SLIT<span class=\"text-purple-500\">.IO</span> - Быстрые и безопасные онлайн-инструменты","plainTitle":"SLIT.IO - Быстрые и безопасные онлайн-инструменты","description":"Ваша коллекция утилит, работающих прямо в браузере. Быстро, безопасно и конфиденциально.","lang":"ru-RU","allTools":"Все инструменты"};
const home = {"searchPlaceholder":"Поиск инструментов (например, PDF, изображение, конвертер)...","noResults":"Ой! Инструменты по вашему запросу не найдены."};
const nav = {"feedback":"Обратная связь","support":"Поддержать проект","about":"О проекте","privacy":"Конфиденциальность","blog":"Блог","openMenu":"Открыть меню"};
const categories = {"images":"Изображения","files":"Файлы","text":"Текст","converters":"Конвертеры","media":"Медиа","generators":"Генераторы"};
const donation = {"title":"Поддержка через Pix","description":"Отсканируйте QR-код ниже с помощью банковского приложения. Быстро, удобно и без комиссии! (Доступно в Бразилии)","orKey":"Или используйте случайный ключ:","international":"Международная поддержка","crypto":"Криптовалюты","copy":"Копировать","copied":"Скопировано!","pixKeyLabel":"Ключ Pix","qrCodeAlt":"QR-код Pix","methods":{"paypal":"PayPal","stripe":"Карта (Stripe)","kofi":"Buy Me a Coffee / Ko-fi","btc":"Bitcoin (BTC)","eth":"Ethereum (ETH)","usdt":"USDT (TRC20)"},"descriptions":{"paypal":"Быстро и безопасно. Принимает баланс и карты.","stripe":"Пожертвовать с помощью кредитной/дебетовой карты.","kofi":"Купите кофе разработчику.","crypto":"Полная конфиденциальность и без посредников."}};
const privacyReport = {"title":"Проверенная конфиденциальность","badge":"100% локально","description":"Ни одни данные не покидают ваш браузер. Обработка происходит полностью на вашем устройстве с использованием Web Crypto API, WebAssembly и других современных технологий."};
const howItWorks = {"title":"Как это работает?","background-remover":"Использует ИИ-модель «RMBG», работающую локально в вашем браузере через библиотеку ONNX Runtime Web. Обработка изображений выполняется на вашем CPU/GPU без отправки чего-либо на внешние серверы.","file-decompressor":"Использует библиотеки JSZip и js-untar для чтения бинарной структуры сжатых файлов непосредственно в памяти браузера, что позволяет извлекать отдельные файлы.","media-compressor":"Использует FFmpeg, скомпилированный для WebAssembly (WASM). Это даёт мощность самого популярного в мире инструмента для обработки видео прямо в вашем браузере.","file-encryptor":"Использует встроенный Web Crypto API браузера с алгоритмом AES-GCM на 256 бит. Пароль выводится с помощью PBKDF2 с 100 000 итерациями SHA-256.","hash-generator":"Использует функцию «subtle.digest» Web Crypto API для мгновенного и безопасного вычисления хеша SHA-256 текстов или файлов.","file-compressor":"Использует библиотеку JSZip для создания нового сжатого файла в памяти, упаковывая выбранные файлы с максимальным уровнем сжатия DEFLATE.","word-counter":"Применяет регулярные выражения и логику обработки строк JavaScript для анализа текста и вычисления подробной статистики в реальном времени.","file-converter":"Комбинирует Canvas API для изображений и PDF.js для документов, позволяя конвертировать визуальные форматы без зависимости от облачной обработки.","image-resizer":"Использует Canvas API браузера для перерисовки изображения с указанными новыми размерами, применяя алгоритмы интерполяции для сохранения качества.","json-formatter":"Использует встроенные методы JSON.parse и JSON.stringify с пользовательским форматированием для мгновенной валидации и организации структур данных JSON.","qr-generator":"Применяет алгоритмы генерации точечной матрицы для преобразования строк в визуальные QR-коды, отображая результат на canvas для скачивания.","exif-extractor":"Использует библиотеку exifr для чтения бинарных буферов изображений и извлечения скрытых метаданных, таких как координаты GPS, модель камеры и настройки экспозиции."};
const howToUse = {"background-remover":["Нажмите «Выбрать изображение» или перетащите фотографию","Подождите несколько секунд, пока ИИ обработает ваше изображение","Скачайте результат с прозрачным фоном"],"file-decompressor":["Нажмите «Выбрать архив» или перетащите файл .zip или .tar","Просмотрите содержимое архива","Скачайте отдельные файлы или извлеките все"],"media-compressor":["Выберите файл изображения или видео","При необходимости настройте ползунок качества","Нажмите «Сжать» и скачайте оптимизированный файл"],"file-encryptor":["Выберите файл и введите надёжный пароль","Выберите режим шифрования или дешифрования","Безопасно скачайте зашифрованный/дешифрованный файл"],"hash-generator":["Введите текст или выберите файл для хеширования","Хеш SHA-256 генерируется мгновенно","Скопируйте хеш или сравните его с другим значением"],"file-compressor":["Выберите один или несколько файлов для сжатия","Выберите формат ZIP или TAR","Скачайте сжатый архив"],"word-counter":["Вставьте или введите текст в поле ввода","Просмотрите статистику в реальном времени (слова, символы, предложения)","Скопируйте результат или очистите для нового текста"],"file-converter":["Выберите файл для конвертации","Выберите формат вывода","Скачайте конвертированный файл"],"image-resizer":["Выберите изображение для изменения размера","Введите желаемую ширину и высоту","Скачайте изображение с новым размером"],"json-formatter":["Вставьте данные JSON в редактор","Нажмите «Форматировать» для красивого отображения или «Минифицировать» для сжатия","Скопируйте результат в буфер обмена"],"qr-generator":["Введите URL, текст или данные Wi-Fi","QR-код генерируется мгновенно","Скачайте QR-код в формате PNG"],"exif-extractor":["Выберите фотографию (JPEG, HEIC и т.д.)","Просмотрите координаты GPS, настройки камеры и другое","При необходимости просмотрите местоположение на Google Maps"],"password-generator":["Задайте желаемую длину пароля","Выберите типы символов для включения","Нажмите «Сгенерировать» и скопируйте безопасный пароль"],"base64-tool":["Введите текст или вставьте строку Base64","Выберите режим кодирования или декодирования","Скопируйте результат в буфер обмена"],"uuid-generator":["Задайте количество UUID для генерации","Выберите прописные или строчные буквы","Нажмите «Сгенерировать» и скопируйте отдельные или все UUID"],"timestamp-converter":["Просмотрите текущую метку времени Unix","Введите метку времени для преобразования в дату","Или выберите дату для получения её метки времени Unix"],"lorem-generator":["Задайте количество слов для генерации","Включите опцию «Начать с Lorem ipsum»","Нажмите «Сгенерировать» и скопируйте текст-заглушку"],"case-converter":["Вставьте или введите текст в поле ввода","Выберите нужный стиль регистра из вариантов","Скопируйте результат"],"color-picker":["Используйте палитру для выбора цвета","Просмотрите значения HEX, RGB и HSL мгновенно","Скопируйте любой формат одним нажатием"],"markdown-preview":["Пишите Markdown слева","Просмотрите отрендеренный предпросмотр справа","Поддерживает заголовки, жирный, курсив, код и ссылки"]};
const faq = {"q1":"Безопасно ли использовать SLIT.IO?","a1":"Да, это на 100% безопасно. Все файлы и данные обрабатываются локально в вашем браузере. Ничего не отправляется на наши серверы.","q2":"Нужно ли платить за использование?","a2":"Нет, все инструменты бесплатны и без рекламы. Проект поддерживается пожертвованиями сообщества.","q3":"Работает ли он оффлайн?","a3":"Да! Благодаря технологии PWA после первого входа большинство инструментов работают даже без подключения к интернету."};
const tools$1 = /* #__PURE__ */ JSON.parse("{\"background-remover\":{\"title\":\"Бесплатный онлайн-удалитель фона с изображений - 100% автоматический\",\"description\":\"Мгновенно удаляйте фон с фотографий с помощью ИИ. Высокое качество, бесплатно и без регистрации. Обработка выполняется на 100% в вашем браузере.\",\"icon\":\"🖼️\",\"features\":[\"Локальная обработка с помощью ИИ (ONNX Runtime)\",\"Сохранение разрешения оригинального изображения\",\"Полная конфиденциальность: фотографии не покидают ваш ПК\",\"Экспорт в прозрачный PNG\"],\"faq\":[{\"q\":\"Бесплатен ли удалитель фона?\",\"a\":\"Да, SLIT.IO предлагает полностью бесплатное и неограниченное удаление фона без скрытых платежей или водяных знаков.\"},{\"q\":\"Отправляются ли мои фотографии на какой-либо сервер?\",\"a\":\"Нет. В отличие от других сайтов, наш ИИ работает прямо в вашем браузере. Ваши изображения никогда не покидают ваше устройство.\"},{\"q\":\"Есть ли ограничение на размер изображения?\",\"a\":\"Мы не устанавливаем строгих ограничений, но производительность зависит от вашего оборудования, поскольку обработка выполняется локально.\"}]},\"file-decompressor\":{\"title\":\"Бесплатный онлайн-извлекатель файлов ZIP и TAR\",\"description\":\"Извлекайте файлы ZIP и TAR прямо в вашем браузере безопасно. Распаковывайте файлы онлайн без установки программного обеспечения, обеспечивая 100% конфиденциальность.\",\"icon\":\"📦\",\"features\":[\"Поддержка форматов .zip и .tar\",\"Извлечение отдельных файлов\",\"100% локальная обработка (без загрузки)\",\"Предпросмотр содержимого архива\"],\"faq\":[{\"q\":\"Могу ли я извлекать большие файлы?\",\"a\":\"Да, при условии, что у вашего браузера достаточно доступной памяти. SLIT.IO обрабатывает всё локально, поэтому ограничений на загрузку нет.\"},{\"q\":\"Поддерживает ли сайт файлы с паролем?\",\"a\":\"В настоящее время мы поддерживаем стандартное извлечение ZIP и TAR. Поддержка паролей находится в нашем плане развития.\"}]},\"media-compressor\":{\"title\":\"Онлайн-компрессор видео и изображений - без потери качества\",\"description\":\"Уменьшайте размер видео MP4 и изображений PNG/JPG/WEBP при сохранении высокого качества. Бесплатный онлайн-компрессор медиа, ориентированный на конфиденциальность.\",\"icon\":\"🗜️\",\"features\":[\"Сжатие видео через FFmpeg WASM\",\"Настройка качества\",\"Полная конфиденциальность: локальная обработка медиа\",\"Поддержка MP4, WebM, PNG, JPG и WEBP\"],\"faq\":[{\"q\":\"Значительно ли падает качество видео?\",\"a\":\"Вы имеете полный контроль над уровнем качества. Наш инструмент находит оптимальный баланс между размером и чёткостью.\"},{\"q\":\"Сколько времени занимает сжатие?\",\"a\":\"Это зависит от вычислительной мощности вашего устройства, поскольку мы используем локальное оборудование для обеспечения вашей конфиденциальности.\"}]},\"file-encryptor\":{\"title\":\"Безопасное онлайн-шифрование файлов AES-256\",\"description\":\"Защитите свои файлы шифрованием AES-256 бит прямо в браузере. Шифруйте и расшифровывайте файлы локально с паролем безопасно.\",\"icon\":\"🔒\",\"features\":[\"Алгоритм AES-GCM на 256 бит\",\"Безопасное выведение ключа (PBKDF2)\",\"Локальная обработка через Web Crypto API\",\"Полностью работает оффлайн после загрузки\"],\"faq\":[{\"q\":\"Хранит ли SLIT.IO мой пароль?\",\"a\":\"Никогда. Ваш пароль и файлы никогда не покидают ваш компьютер. Если вы забудете пароль, мы не сможем восстановить ваши данные.\"},{\"q\":\"Безопасно ли это для конфиденциальных файлов?\",\"a\":\"Да, потому что вы ничего не «отправляете». Шифрование происходит в вашем браузере. Это как использовать локальное программное обеспечение, но без установки чего-либо.\"}]},\"hash-generator\":{\"title\":\"Безопасный онлайн-генератор хешей SHA-256\",\"description\":\"Генерируйте хеши SHA-256 для любого текста или файла. Проверяйте целостность файлов онлайн бесплатно с 100% локальной обработкой.\",\"icon\":\"🔢\",\"features\":[\"Мгновенные хеши для текста и файлов\",\"Встроенное сравнение хешей\",\"Полная конфиденциальность через Web Crypto API\",\"Чистый и удобный интерфейс\"],\"faq\":[{\"q\":\"Что такое хеш SHA-256?\",\"a\":\"Это уникальная цифровая подпись для ваших данных. Если хотя бы один бит в файле изменится, хеш будет совершенно другим.\"},{\"q\":\"Могу ли я генерировать хеши для больших файлов?\",\"a\":\"Да, наш инструмент обрабатывает файлы блоками локально, что позволяет проверять файлы в несколько ГБ безопасно.\"}]},\"file-compressor\":{\"title\":\"Бесплатный онлайн-компрессор ZIP-файлов\",\"description\":\"Создавайте ZIP-файлы из нескольких файлов легко и безопасно. Сжимайте файлы онлайн без отправки данных в облако.\",\"icon\":\"📁\",\"features\":[\"Создание ZIP-архивов в реальном времени\",\"Высокоэффективное сжатие DEFLATE\",\"Без ограничений на количество файлов\",\"Полная конфиденциальность: локальная обработка файлов\"],\"faq\":[{\"q\":\"Есть ли ограничение на файлы для ZIP?\",\"a\":\"Мы не устанавливаем ограничений. Единственное ограничение — это память и вычислительная мощность вашего устройства.\"}]},\"word-counter\":{\"title\":\"Бесплатный онлайн-счётчик слов и символов\",\"description\":\"Подсчитывайте слова, символы, предложения и абзацы в реальном времени. Анализируйте время чтения и произношения вашего текста бесплатно.\",\"icon\":\"📝\",\"features\":[\"Подсчёт в реальном времени\",\"Оценка времени чтения и произношения\",\"Подробная статистика абзацев\",\"Мгновенная локальная обработка\"],\"faq\":[{\"q\":\"Сохраняется ли мой текст?\",\"a\":\"Нет. Вся обработка текста происходит в памяти вашего браузера и удаляется при закрытии страницы.\"}]},\"file-converter\":{\"title\":\"Бесплатный онлайн-конвертер файлов - изображения, PDF и JSON\",\"description\":\"Конвертируйте изображения, PDF, JSON и CSV прямо в вашем браузере. Безопасный, быстрый конвертер файлов без облачной загрузки.\",\"icon\":\"🔄\",\"features\":[\"Конвертация между форматами изображений (PNG, JPG, WEBP)\",\"Извлечение страниц PDF в изображения\",\"Конвертер JSON в CSV и наоборот\",\"Локальная обработка через Canvas и PDF.js\"],\"faq\":[{\"q\":\"Могу ли я конвертировать PDF в Word?\",\"a\":\"В настоящее время мы сосредоточены на визуальных и информационных конвертациях. Больше форматов появится в ближайшее время!\"}]},\"image-resizer\":{\"title\":\"Бесплатный онлайн-изменитель размера изображений\",\"description\":\"Изменяйте размеры изображений без потери качества. Изменяйте размер фотографий онлайн безопасно и быстро с локальной обработкой.\",\"icon\":\"📏\",\"features\":[\"Изменение по ширине и высоте\",\"Сохранение пропорций оригинала\",\"Обработка через Canvas API\",\"Гарантия конфиденциальности: фотографии не покидают ваш ПК\"],\"faq\":[{\"q\":\"Теряет ли изображение качество при изменении размера?\",\"a\":\"Мы используем алгоритмы интерполяции браузера для обеспечения чёткости изображения при новых размерах.\"}]},\"json-formatter\":{\"title\":\"Онлайн-форматирователь и валидатор JSON\",\"description\":\"Валидируйте и форматируйте ваш JSON-код мгновенно. Бесплатный онлайн-инструмент для разработчиков, ориентированный на скорость и конфиденциальность.\",\"icon\":\"{}\",\"features\":[\"Мгновенное форматирование\",\"Минификация JSON\",\"Валидация синтаксиса в реальном времени\",\"Безопасная локальная обработка\"],\"faq\":[{\"q\":\"Безопасно ли вставлять сюда производственные данные?\",\"a\":\"Да. В отличие от других форматировщиков, SLIT.IO не отправляет ваши данные на сервер. Обработка происходит на 100% на вашем компьютере.\"}]},\"qr-generator\":{\"title\":\"Бесплатный и настраиваемый онлайн-генератор QR-кодов\",\"description\":\"Создавайте QR-коды для ссылок, текста или Wi-Fi. Генерируйте ваш QR-код мгновенно с полной конфиденциальностью и без отслеживания.\",\"icon\":\"📱\",\"features\":[\"Мгновенная генерация QR-кодов\",\"Скачивание в высоком разрешении PNG\",\"Без истечения срока: ваши коды работают вечно\",\"Полная конфиденциальность: без отслеживания данных\"],\"faq\":[{\"q\":\"Истекает ли срок действия QR-кодов?\",\"a\":\"Нет. Сгенерированные коды статические и будут работать вечно, без платы или перенаправлений.\"}]},\"exif-extractor\":{\"title\":\"Онлайн-чтение метаданных EXIF - просмотр GPS фотографий\",\"description\":\"Извлекайте скрытую информацию из ваших фотографий, такую как координаты GPS, модель камеры и дата. Просматривайте метаданные EXIF с полной конфиденциальностью.\",\"icon\":\"ℹ️\",\"features\":[\"Просмотр координат GPS на картах\",\"Технические данные камеры (ISO, фокусное расстояние и т.д.)\",\"Полная конфиденциальность: локальное чтение метаданных\",\"Поддержка JPEG, HEIC и других форматов\"],\"faq\":[{\"q\":\"Как удалить метаданные?\",\"a\":\"Используя наш компрессор медиа, чувствительные метаданные автоматически удаляются для вашей защиты.\"}]},\"password-generator\":{\"title\":\"Бесплатный онлайн-генератор паролей - надёжный и безопасный\",\"description\":\"Генерируйте надёжные случайные пароли мгновенно. Контролируйте длину, прописные, строчные буквы, цифры и символы. Всё генерируется в вашем браузере.\",\"icon\":\"🔑\",\"features\":[\"Криптографически безопасная случайная генерация\",\"Настраиваемая длина (8-64 символа)\",\"Включение/исключение прописных, цифр, символов\",\"Мгновенный индикатор надёжности\"],\"faq\":[{\"q\":\"Безопасны ли сгенерированные пароли?\",\"a\":\"Да. Пароли генерируются с помощью crypto.getRandomValues(), который использует криптографический источник случайных данных операционной системы.\"}]},\"base64-tool\":{\"title\":\"Бесплатный онлайн-кодировщик и декодировщик Base64\",\"description\":\"Кодируйте текст в Base64 или декодируйте Base64 в текст мгновенно. Поддерживает полный Unicode, включая эмодзи. Вся обработка выполняется локально в вашем браузере.\",\"icon\":\"🔐\",\"features\":[\"Кодирование и декодирование Base64\",\"Полная поддержка Unicode, включая эмодзи\",\"Мгновенная конвертация\",\"100% обработка на стороне клиента\"],\"faq\":[{\"q\":\"Что такое Base64?\",\"a\":\"Base64 — это схема кодирования, которая представляют бинарные данные в виде текста ASCII, обычно используемая для встраивания данных в URL и электронные письма.\"}]},\"uuid-generator\":{\"title\":\"Бесплатный онлайн-генератор UUID v4\",\"description\":\"Генерируйте UUID v4 (случайные) мгновенно. Выбирайте прописные или строчные буквы, генерируйте несколько UUID одновременно. Вся обработка локальная и конфиденциальная.\",\"icon\":\"🆔\",\"features\":[\"Генерация UUID v4 (криптографически случайные)\",\"Опция прописных/строчных букв\",\"Генерация до 100 UUID одновременно\",\"Копирование одним нажатием в буфер обмена\"],\"faq\":[{\"q\":\"Что такое UUID?\",\"a\":\"UUID (Universally Unique Identifier) — это 128-битный идентификатор, используемый для уникальной идентификации информации в компьютерных системах.\"}]},\"timestamp-converter\":{\"title\":\"Бесплатный онлайн-конвертер меток времени Unix\",\"description\":\"Конвертируйте метки времени Unix и читаемые даты мгновенно. Текущая метка времени в реальном времени. Вся обработка локальная.\",\"icon\":\"⏱️\",\"features\":[\"Текущая метка времени Unix в реальном времени\",\"Конвертация метки времени в дату\",\"Конвертация даты в метку времени\",\"Мгновенные результаты, без загрузки\"],\"faq\":[{\"q\":\"Что такое метка времени Unix?\",\"a\":\"Метка времени Unix — это количество секунд, прошедших с 1 января 1970 года (UTC), также известная как эпоха Unix.\"}]},\"lorem-generator\":{\"title\":\"Бесплатный онлайн-генератор Lorem Ipsum\",\"description\":\"Генерируйте текст-заглушку мгновенно. Выбирайте количество слов. Идеально для макетов дизайна и тестирования макетов.\",\"icon\":\"📄\",\"features\":[\"Настраиваемое количество слов (10-5000)\",\"Опция начала с «Lorem ipsum»\",\"Мгновенная генерация\",\"Копирование одним нажатием\"],\"faq\":[{\"q\":\"Что такое Lorem Ipsum?\",\"a\":\"Lorem Ipsum — это текст-заглушка, обычно используемый в индустрии дизайна и печати для демонстрации визуальной формы документа.\"}]},\"case-converter\":{\"title\":\"Бесплатный онлайн-конвертер регистра текста\",\"description\":\"Конвертируйте текст в ВЕРХНИЙ РЕГИСТР, нижний регистр, camelCase, snake_case, kebab-case, PascalCase и другие. Мгновенная конвертация в вашем браузере.\",\"icon\":\"🔤\",\"features\":[\"8 стилей регистра: нижний, верхний, заголовочный, предложение, camel, snake, kebab, pascal\",\"Мгновенная конвертация\",\"Копирование одним нажатием\",\"Работает с любым текстом\"],\"faq\":[{\"q\":\"Что такое camelCase?\",\"a\":\"camelCase — это соглашение об именовании, при котором каждое слово начинается с заглавной буквы, кроме первого, например «myVariableName».\"}]},\"color-picker\":{\"title\":\"Бесплатный онлайн-выбор цвета - HEX, RGB, HSL\",\"description\":\"Выберите любой цвет и мгновенно увидьте его значения HEX, RGB и HSL. Визуальный предпросмотр цвета. Вся обработка выполняется локально в вашем браузере.\",\"icon\":\"🎨\",\"features\":[\"Встроенный палитра цветов\",\"Конвертация HEX, RGB, HSL\",\"Предпросмотр цвета в реальном времени\",\"Копирование значений одним нажатием\"],\"faq\":[{\"q\":\"Что такое HEX-цвет?\",\"a\":\"HEX-цвет — это 6-значное шестнадцатеричное число, представляющее значения RGB, например #6b21a8 для фиолетового.\"}]},\"markdown-preview\":{\"title\":\"Бесплатный онлайн-редактор предпросмотра Markdown\",\"description\":\"Пишите Markdown слева, просматривайте отрендеренный предпросмотр справа. Поддерживает заголовки, жирный, курсив, код, ссылки и списки. Всё в вашем браузере.\",\"icon\":\"📑\",\"features\":[\"Предпросмотр в реальном времени\",\"Поддержка заголовков, жирного, курсива, кода\",\"Поддержка ссылок и списков\",\"Редактор и предпросмотр бок о бок\"],\"faq\":[{\"q\":\"Что такое Markdown?\",\"a\":\"Markdown — это облегчённый язык разметки, используемый для форматирования простого текста, обычно применяемый для документации, README и форумов.\"}]},\"jwt-decoder\":{\"title\":\"Декодер JWT\",\"description\":\"Мгновенно декодируйте и просматривайте JWT токены в браузере. Заголовок, полезная нагрузка и подпись.\",\"icon\":\"🔑\",\"features\":[\"Мгновенно декодирует JWT токены\",\"Показывает заголовок, полезную нагрузку и подпись\",\"Автоматически форматирует даты\",\"100% на стороне клиента\"],\"faq\":[{\"q\":\"Что такое JWT?\",\"a\":\"JSON Web Token — компактный формат представления утверждений.\"},{\"q\":\"Отправляются ли мои данные на сервер?\",\"a\":\"Нет. Всё декодируется локально в браузере.\"}]},\"regex-tester\":{\"title\":\"Тестер Regex\",\"description\":\"Мгновенно тестируйте регулярные выражения с подсветкой совпадений.\",\"icon\":\"🔍\",\"features\":[\"Подсветка совпадений в реальном времени\",\"Поддерживает флаги g, i, m, s\",\"Показывает группы и индексы\",\"Отображение ошибок для неверных паттернов\"],\"faq\":[{\"q\":\"Какой синтаксис поддерживается?\",\"a\":\"Полный синтаксис регулярных выражений JavaScript.\"},{\"q\":\"Подсвечиваются ли совпадения?\",\"a\":\"Да, все совпадения подсвечиваются жёлтым.\"}]},\"text-diff\":{\"title\":\"Сравнитель Текстов\",\"description\":\"Сравните два текста бок о бок с цветовым кодированием различий.\",\"icon\":\"📊\",\"features\":[\"Сравнение бок о бок\",\"Цветовое кодирование изменений\",\"Автоматическое форматирование JSON\",\"Поменять панели одним кликом\"],\"faq\":[{\"q\":\"Как работает алгоритм?\",\"a\":\"Использует алгоритм LCS для нахождения минимального редактирования.\"},{\"q\":\"Можно ли сравнивать JSON?\",\"a\":\"Да, используйте кнопку Форматировать перед сравнением.\"}]}}");
const blog = {"title":"Блог","description":"Статьи о конфиденциальности, обработке на стороне клиента и инструментах веб-разработки.","backToList":"Вернуться ко всем статьям","readMore":"Читать далее","minRead":"мин чтения","minutesShort":"мин"};
const footer = {"rights":"Все права защищены.","navigation":"Навигация","community":"Сообщество","supportTitle":"Поддержите нас","supportText":"Понравился SLIT.IO? Поддержите проект!","tools":"Инструменты","feedback":"Обратная связь","about":"О проекте","privacy":"Конфиденциальность"};
const theme = {"toggle":"Переключить тему"};
const search = {"clear":"Очистить поиск","noResultsFeedback":"Не нашли инструмент? Предложите свой!","suggestTool":"Предложить инструмент"};
const recentTools = {"title":"Недавно использованные"};
const feedbackPage = {"title":"Оставьте свою обратную связь","description":"Ваше мнение очень важно для нас! Используйте форму ниже, чтобы предложить новые инструменты, сообщить о проблемах или просто рассказать нам о вашем любимом инструменте.","thanks":"Мы ценим ваше время и вклад!","sendAnother":"Отправить ещё"};
const supportPage = {"title":"Поддержите SLIT.IO","description":"SLIT.IO — это независимый проект, поддерживаемый с целью предоставления полезных, бесплатных и уважающих конфиденциальность инструментов. Если вы считаете этот сайт полезным, пожалуйста, рассмотрите возможность сделать небольшой вклад. Ваша помощь необходима для покрытия расходов на поддержку и разработку новых функций!"};
const toolPage = {"faq":"Часто задаваемые вопросы","related":"Похожие инструменты","howToUse":"Как использовать","whyChoose":"Почему выбирают SLIT.IO","step1":"Шаг 1","step2":"Шаг 2","step3":"Шаг 3","whyLocal":"100% локальная обработка","whyLocalDesc":"Ваши файлы никогда не покидают браузер. Всё обрабатывается локально с помощью JavaScript и WebAssembly.","whyFree":"Полностью бесплатно","whyFreeDesc":"Без скрытых платежей, без водяных знаков, без регистрации. Все инструменты на 100% бесплатны.","whyPrivacy":"Конфиденциальность в первую очередь","whyPrivacyDesc":"Без сбора данных, без отслеживающих файлов cookie, без обработки на стороне сервера. Ваша конфиденциальность гарантирована.","supportCta":"Понравился этот инструмент? Поддержите проект, чтобы он оставался бесплатным и без рекламы.","supportButton":"Поддержать проект"};
const components = /* #__PURE__ */ JSON.parse("{\"jsonFormatter\":{\"placeholder\":\"Вставьте ваш JSON сюда...\",\"format\":\"Форматировать JSON\",\"minify\":\"Минифицировать JSON\",\"validate\":\"Валидировать JSON\",\"invalid\":\"Неверный JSON!\",\"valid\":\"Верный JSON!\",\"clear\":\"Очистить\",\"copy\":\"Копировать\",\"copied\":\"Скопировано!\"},\"qrGenerator\":{\"placeholder\":\"Введите URL или текст для QR-кода...\",\"download\":\"Скачать QR-код\",\"error\":\"Ошибка генерации QR-кода\",\"preview\":\"Предпросмотр QR-кода\"},\"exifExtractor\":{\"selectImage\":\"Выбрать фотографию\",\"noExif\":\"Метаданные EXIF не найдены в этом изображении.\",\"basicInfo\":\"Основная информация\",\"cameraSettings\":\"Настройки камеры\",\"location\":\"Местоположение\",\"make\":\"Производитель\",\"model\":\"Модель\",\"software\":\"Программное обеспечение\",\"dateTime\":\"Дата/время\",\"exposure\":\"Экспозиция\",\"aperture\":\"Диафрагма\",\"iso\":\"ISO\",\"focalLength\":\"Фокусное расстояние\",\"gps\":\"Координаты GPS\",\"readingMetadata\":\"Чтение метаданных...\",\"viewOnMaps\":\"Посмотреть на Google Maps\",\"noGps\":\"Координаты GPS не найдены\",\"altPreview\":\"Предпросмотр фотографии\",\"errorParsing\":\"Ошибка чтения данных EXIF\",\"showAllTags\":\"Показать все теги\",\"hideAllTags\":\"Скрыть теги\"},\"loading\":{\"message\":\"Загрузка инструмента...\",\"error\":\"Ошибка: Инструмент с ID «{id}» не найден или не реализован.\",\"fallbackError\":\"Произошла ошибка при загрузке этого инструмента. Пожалуйста, попробуйте перезагрузить страницу.\",\"genericPhrases\":[\"Подождите немного, происходит магия...\",\"Обрабатываем ваши файлы...\",\"Почти готово! Пока обрабатываем, выпейте кофе...\",\"Усердно работаем, чтобы всё получилось идеально.\",\"Ещё совсем немного...\",\"Мы стараемся изо всех сил!\",\"Считаем пиксели... их очень много!\",\"Сжимаем, шифруем, конвертируем... фух!\",\"Ваши файлы в надёжных руках.\"]},\"fileCompressor\":{\"selectFiles\":\"Выбрать файлы\",\"filesSelected\":\"файл(ов) выбрано\",\"compressButton\":\"Сжать\",\"compressing\":\"Сжатие файлов...\",\"selectedFilesTitle\":\"Выбранные файлы:\",\"compressedFileReadyTitle\":\"Сжатый файл готов!\",\"download\":\"Скачать\",\"downloadNameZip\":\"files.zip\",\"downloadNameTar\":\"files.tar\",\"errorNoFiles\":\"Пожалуйста, выберите хотя бы один файл для сжатия.\",\"dragAndDrop\":\"Перетащите файлы сюда\",\"clear\":\"Очистить\",\"outputFormat\":\"Формат вывода\",\"errorCompressing\":\"Произошла ошибка при сжатии файлов:\"},\"mediaCompressor\":{\"selectImage\":\"Выбрать изображение или видео\",\"quality\":\"Качество\",\"compressButton\":\"Сжать изображение\",\"compressVideoButton\":\"Сжать видео\",\"processing\":\"Сжатие медиа...\",\"original\":\"Оригинал\",\"compressed\":\"Сжатое\",\"reduction\":\"уменьшение\",\"waiting\":\"Ожидание сжатия...\",\"errorInvalidFile\":\"Пожалуйста, выберите действительное изображение (JPEG, PNG, WEBP) или видео (MP4, WebM, OGG).\",\"errorCanvas\":\"Не удалось получить контекст canvas.\",\"dragAndDrop\":\"Перетащите изображение или видео сюда\",\"selectAnother\":\"Выбрать другой файл\",\"downloadPrefix\":\"сжатое\",\"download\":\"Скачать\",\"errorWorker\":\"Ошибка загрузки обработчика медиа. Пожалуйста, попробуйте снова.\",\"errorLoadFFmpeg\":\"Ошибка загрузки обработчика видео. Пожалуйста, попробуйте снова.\",\"errorCompressVideo\":\"Ошибка сжатия видео. Пожалуйста, попробуйте снова.\",\"estimated\":\"Примерно\"},\"fileConverter\":{\"selectFile\":\"Выбрать файл\",\"convertTo\":\"Конвертировать в:\",\"convert\":\"Конвертировать\",\"converting\":\"Конвертация файла...\",\"download\":\"Скачать\",\"original\":\"Оригинал\",\"converted\":\"Конвертированное\",\"waiting\":\"Ожидание конвертации...\",\"errorInvalidFile\":\"Пожалуйста, выберите действительный файл (изображение, PDF, JSON, CSV).\",\"errorCanvas\":\"Не удалось получить контекст canvas.\",\"errorConversionFailed\":\"Конвертация не удалась. Пожалуйста, попробуйте снова.\",\"errorConversion\":\"Ошибка при конвертации:\",\"errorInvalidJson\":\"Неверный или пустой JSON. Убедитесь, что это массив объектов.\",\"errorParsingJson\":\"Ошибка чтения JSON. Проверьте синтаксис.\",\"errorInvalidCsv\":\"Неверный или пустой CSV. Убедитесь, что есть заголовки и данные.\",\"errorParsingCsv\":\"Ошибка чтения CSV. Проверьте синтаксис.\",\"noPreview\":\"Нет предпросмотра\"},\"fileEncryptor\":{\"encrypt\":\"Зашифровать файл\",\"decrypt\":\"Расшифровать файл\",\"passwordPlaceholder\":\"Введите ваш секретный пароль\",\"processing\":\"Обработка...\",\"encryptButton\":\"Зашифровать файл\",\"decryptButton\":\"Расшифровать файл\",\"result\":\"Результат:\",\"errorFillFile\":\"Пожалуйста, выберите файл и введите пароль.\",\"errorFillEncryptedFile\":\"Пожалуйста, выберите зашифрованный файл и введите пароль.\",\"errorDecrypt\":\"Ошибка расшифровки. Проверьте пароль или зашифрованный файл.\",\"errorEncrypt\":\"Ошибка шифрования. Пожалуйста, попробуйте снова.\",\"errorCryptoNotAvailable\":\"Криптографические функции недоступны в этом браузере или контексте. Убедитесь, что вы используете современный браузер по HTTPS.\",\"dragAndDrop\":\"Перетащите файл сюда\",\"selectFile\":\"Выбрать файл\",\"download\":\"Скачать\",\"passwordStrength\":\"Надёжность пароля\",\"strengthWeak\":\"Слабый\",\"strengthMedium\":\"Средний\",\"strengthStrong\":\"Надёжный\",\"strengthVeryStrong\":\"Очень надёжный\"},\"passwordGenerator\":{\"placeholder\":\"Нажмите «Сгенерировать» для создания пароля\",\"generate\":\"Сгенерировать пароль\",\"length\":\"Длина\",\"uppercase\":\"Прописные (A-Z)\",\"lowercase\":\"Строчные (a-z)\",\"numbers\":\"Цифры (0-9)\",\"symbols\":\"Символы (!@#$...)\",\"copied\":\"Скопировано!\",\"outputLabel\":\"Сгенерированный пароль\",\"noCharset\":\"Выберите хотя бы один тип символов\",\"strength\":{\"weak\":\"Слабый\",\"medium\":\"Средний\",\"strong\":\"Надёжный\"}},\"base64\":{\"encode\":\"Кодировать\",\"decode\":\"Декодировать\",\"inputLabel\":\"Входной текст\",\"inputPlaceholder\":\"Введите текст для кодирования...\",\"inputPlaceholderDecode\":\"Введите строку Base64 для декодирования...\",\"encodeButton\":\"Кодировать в Base64\",\"decodeButton\":\"Декодировать из Base64\",\"result\":\"Результат\",\"copy\":\"Копировать\",\"copied\":\"Скопировано!\",\"error\":\"Неверный ввод. Пожалуйста, проверьте ваш текст.\"},\"uuid\":{\"count\":\"Количество\",\"uppercase\":\"Прописные\",\"generate\":\"Сгенерировать\",\"copyAll\":\"Копировать все\",\"copied\":\"Скопировано!\",\"copiedAll\":\"Все UUID скопированы!\"},\"timestamp\":{\"current\":\"Текущая метка времени Unix\",\"tsToDate\":\"Метка времени → Дата\",\"tsPlaceholder\":\"Введите метку времени Unix...\",\"dateToTs\":\"Дата → Метка времени\",\"invalidTimestamp\":\"Неверная метка времени\",\"invalidDate\":\"Неверная дата\",\"copied\":\"Скопировано!\"},\"lorem\":{\"wordCount\":\"Количество слов\",\"startLorem\":\"Начать с «Lorem ipsum»\",\"generate\":\"Сгенерировать\",\"copy\":\"Копировать\",\"copied\":\"Скопировано!\",\"charCount\":\"Символы\"},\"caseConverter\":{\"inputLabel\":\"Входной текст\",\"placeholder\":\"Введите текст для конвертации...\",\"result\":\"Результат\",\"copy\":\"Копировать\",\"copied\":\"Скопировано!\",\"cases\":{\"lowercase\":\"нижний регистр\",\"uppercase\":\"ВЕРХНИЙ РЕГИСТР\",\"titlecase\":\"Заглавные Буквы\",\"sentencecase\":\"Как предложение\",\"camelcase\":\"camelCase\",\"snakecase\":\"snake_case\",\"kebabcase\":\"kebab-case\",\"pascalcase\":\"PascalCase\"}},\"colorPicker\":{\"pickerLabel\":\"Палитра цветов\",\"preview\":\"Предпросмотр цвета\",\"copied\":\"Скопировано!\"},\"markdown\":{\"input\":\"Markdown\",\"preview\":\"Предпросмотр\"},\"hashGenerator\":{\"placeholder\":\"Введите текст для генерации хеша SHA-256...\",\"generating\":\"Генерация...\",\"generateButton\":\"Сгенерировать хеш\",\"generatedHash\":\"Сгенерированный хеш SHA-256:\",\"verifyOptional\":\"Проверить хеш (необязательно):\",\"verifyPlaceholder\":\"Вставьте хеш для сравнения...\",\"match\":\"✅ Хеши совпадают!\",\"noMatch\":\"❌ Хеши НЕ совпадают!\",\"errorGeneratingHash\":\"Ошибка генерации хеша.\",\"errorCryptoNotAvailable\":\"Криптографические функции недоступны в этом браузере или контексте. Убедитесь, что вы используете современный браузер по HTTPS.\",\"clear\":\"Очистить\",\"copy\":\"Копировать\",\"copied\":\"Скопировано!\"},\"backgroundRemover\":{\"selectImage\":\"Выбрать изображение\",\"processing\":\"Обработка...\",\"original\":\"Оригинал\",\"result\":\"Результат\",\"waiting\":\"Ожидание изображения...\",\"resultHere\":\"Результат появится здесь.\",\"download\":\"Скачать\",\"errorProcessing\":\"Ошибка: обработка изображения не вернула действительный результат.\",\"dragAndDrop\":\"Перетащите изображение сюда\",\"selectAnother\":\"Выбрать другое изображение\",\"errorInvalidFile\":\"Пожалуйста, выберите действительный файл изображения.\",\"altResult\":\"Изображение без фона\",\"downloadName\":\"no-background\",\"loadingPhrases\":[\"Подождите, происходит магия...\",\"Удаляем фон, пиксель за пикселем!\",\"Почти готово! Пока обрабатываем, выпейте кофе...\",\"Не волнуйтесь, мы не удалим ваше хорошее настроение!\",\"Считаем пиксели... их очень много!\",\"Обрабатываем ваше изображение быстрее молнии (почти)!\",\"Готовим изображение для вашего следующего большого проекта.\",\"Подождите, мы обновляем вашу фотографию.\",\"Ваш фон вот-вот исчезнет!\",\"Мы усердно работаем, чтобы ваше изображение стало идеальным.\"]},\"wordCounter\":{\"placeholder\":\"Вставьте текст сюда...\",\"words\":\"Слова\",\"characters\":\"Символы\",\"sentences\":\"Предложения\",\"paragraphs\":\"Абзацы\",\"readingTime\":\"Время чтения\",\"speakingTime\":\"Время произношения\",\"minutes\":\"мин\",\"seconds\":\"сек\",\"clear\":\"Очистить\",\"copy\":\"Копировать\",\"copied\":\"Скопировано!\"},\"fileDecompressor\":{\"readingArchive\":\"Чтение архива...\",\"selectArchive\":\"Выбрать архив\",\"fileContents\":\"Содержимое файлов:\",\"fileName\":\"Имя файла\",\"size\":\"Размер\",\"action\":\"Действие\",\"folder\":\"Папка\",\"download\":\"Скачать\",\"errorInvalidArchive\":\"Пожалуйста, выберите действительный файл .zip или .tar.\",\"errorReadingArchive\":\"Произошла ошибка при чтении файла. Возможно, файл повреждён или не является поддерживаемым форматом.\",\"dragAndDrop\":\"Перетащите файл .zip или .tar сюда\",\"selectAnother\":\"Выбрать другой файл\"},\"imageResizer\":{\"selectImage\":\"Выбрать изображение\",\"dragAndDrop\":\"Перетащите изображение сюда\",\"errorInvalidFile\":\"Пожалуйста, выберите действительный файл изображения.\",\"original\":\"Оригинал\",\"resized\":\"Изменённое\",\"waiting\":\"Ожидание изменения размера...\",\"width\":\"Ширина\",\"height\":\"Высота\",\"resizeButton\":\"Изменить размер изображения\",\"resizing\":\"Изменение размера изображения...\",\"download\":\"Скачать\",\"errorDimensions\":\"Пожалуйста, введите действительные ширину и высоту.\",\"errorCanvas\":\"Не удалось получить контекст canvas.\",\"errorLoadingImage\":\"Ошибка загрузки изображения.\",\"errorReadingFile\":\"Ошибка чтения файла.\"},\"feedbackForm\":{\"nameLabel\":\"Имя\",\"namePlaceholder\":\"Ваше имя (необязательно)\",\"emailLabel\":\"Электронная почта\",\"emailPlaceholder\":\"Ваша почта (для связи)\",\"messageLabel\":\"Сообщение\",\"messagePlaceholder\":\"Ваше сообщение...\",\"submitButton\":\"Отправить обратную связь\",\"sending\":\"Отправка...\",\"successMessage\":\"Обратная связь успешно отправлена! Спасибо.\",\"errorMessage\":\"Ошибка отправки обратной связи. Пожалуйста, попробуйте позже.\",\"successHeading\":\"Успешно!\"},\"jwt\":{\"placeholder\":\"Вставьте ваш JWT токен сюда...\",\"decodeButton\":\"Декодировать JWT\",\"paste\":\"Вставить из буфера обмена\",\"copied\":\"Скопировано в буфер обмена\",\"empty\":\"Пожалуйста, введите JWT токен\",\"invalid\":\"Неверный формат JWT. Ожидалось 3 части, разделённые точками.\",\"decodeError\":\"Не удалось декодировать токен. Проверьте формат.\",\"copy\":\"Копировать\"},\"regex\":{\"pattern\":\"Паттерн Regex\",\"patternPlaceholder\":\"напр. ^\\\\d{3}-\\\\d{4}$\",\"testString\":\"Текст для тестирования\",\"testPlaceholder\":\"Введите текст для проверки...\",\"result\":\"Результат совпадения\",\"matchDetails\":\"Детали совпадения\",\"invalidPattern\":\"Неверный паттерн регулярного выражения\",\"copied\":\"Скопировано в буфер обмена\"},\"diff\":{\"left\":\"Оригинал\",\"right\":\"Изменённый\",\"leftPlaceholder\":\"Вставьте оригинальный текст...\",\"rightPlaceholder\":\"Вставьте изменённый текст...\",\"compare\":\"Сравнить\",\"swap\":\"Поменять\",\"clear\":\"Очистить\",\"formatJson\":\"Форматировать JSON\",\"formatted\":\"Текст отформатирован как JSON\",\"added\":\"добавлено\",\"removed\":\"удалено\",\"unchanged\":\"без изменений\"}}");
const privacyPage = {"title":"Политика конфиденциальности","lastUpdated":"Последнее обновление: июль 2026","intro":"SLIT.IO построен на основе конфиденциальности. Эта политика объясняет, как мы работаем с вашими данными — или, точнее, как мы этого не делаем.","section1Title":"1. Без сбора данных","section1":"SLIT.IO не собирает, не хранит и не передаёт никаких персональных данных. Все инструменты обрабатывают файлы и текст исключительно в вашем браузере с использованием клиентского JavaScript и WebAssembly. Никакие данные не покидают ваше устройство.","section2Title":"2. Без обработки на стороне сервера","section2":"Когда вы используете любой инструмент на SLIT.IO — будь то сжатие изображения, шифрование файла, подсчёт слов или удаление фона — обработка происходит на 100% локально в вашем веб-браузере. Ваши файлы никогда не загружаются на какой-либо сервер.","section3Title":"3. Аналитика","section3":"Мы используем Vercel Web Analytics и Speed Insights, которые собирают анонимные агрегированные метрики просмотра страниц и производительности (такие как время загрузки страницы). Эти данные не являются персональными и не могут использоваться для идентификации отдельных пользователей. Файлы cookie для аналитических целей не устанавливаются.","section4Title":"4. Файлы cookie","section4":"SLIT.IO использует только одну запись локального хранилища для запоминания ваших предпочтений темы (светлый/тёмный режим). Отслеживающие файлы cookie не используются.","section5Title":"5. Сторонние сервисы","section5":"Некоторые инструменты загружают модели обработки (такие как модели ONNX для удаления фона) со сторонних CDN. Эти загрузки анонимны — никакая личная информация не отправляется. Никакие другие сторонние сервисы не имеют доступа к вашим данным.","section6Title":"6. Контакты","section6":"Если у вас есть вопросы об этой политике конфиденциальности, вы можете связаться с нами через форму обратной связи."};
const aboutPage = {"title":"О SLIT.IO","description":"SLIT.IO — это открытая коллекция веб-утилит, работающих полностью в вашем браузере. Быстро, безопасно и конфиденциально.","missionTitle":"Наша миссия","mission":"Предоставлять мощные, бесплатные и уважающие конфиденциальность веб-инструменты, которыми любой может пользоваться без установки программного обеспечения или создания учётных записей.","howTitle":"Как это работает","how":"Каждый инструмент использует современные веб-технологии — JavaScript, WebAssembly, Canvas и Web Crypto API — для обработки ваших файлов непосредственно в вашем браузере. Ничего не отправляется на сервер.","openSourceTitle":"Открытый исходный код","openSource":"SLIT.IO — проект с открытым исходным кодом. Вы можете просмотреть код, сообщить о проблемах или внести свой вклад на GitHub.","github":"Посмотреть на GitHub","feedbackTitle":"Свяжитесь с нами","feedback":"Есть предложение, нашли баг или хотите сотрудничать? Мы будем рады вас услышать."};
const notFound = {"title":"Страница не найдена - SLIT.IO","description":"Запрашиваемая страница не существует.","heading":"404","message":"Упс! Эта страница не существует.","backHome":"На главную"};
const supportFab = {"openLabel":"Поддержать проект","title":"Поддержите SLIT.IO","description":"Помогите проекту оставаться бесплатным и без рекламы.","kofi":"Купить мне кофе","pix":"Скопировать ключ PIX","paypal":"PayPal","viewAll":"Посмотреть все варианты","copied":"Скопировано!"};
const homepage = {"openSource":"Открытый код на GitHub","mitLicense":"Лицензия MIT","clientSide":"100% на стороне клиента","whyTitle":"Почему SLIT.IO?","ffmpegTitle":"FFmpeg в браузере","ffmpegDesc":"Сжатие видео с помощью FFmpeg, компилированного в WebAssembly. Обрабатывайте MP4, WebM и другие форматы без загрузки.","aiTitle":"Удаление фона с ИИ","aiDesc":"Удаляйте фон с изображений с помощью моделей ИИ ONNX Runtime, работающих полностью в вашем браузере. Без сервера, без загрузки.","zeroTitle":"Нулевой сбор данных","zeroDesc":"Никаких аккаунтов, никакого отслеживания, никаких куки. Всё работает локально с использованием Web Crypto API и современных API браузера.","techTitle":"Надёжный технологический стек","videoProcessing":"Обработка видео","aiInference":"ИИ-инференс","modernFramework":"Современный фреймворк","feedbackTitle":"Не нашли то, что искали?","feedbackDesc":"Оставьте свой отзыв и запрос. Мы ответим как можно скорее.","feedbackCta":"Оставить отзыв"};
const a11y = {"tocTitle":"Содержание","close":"Закрыть","languageSelector":"Выбор языка","switchTo":"Переключить на"};
const ru = {
  site,
  home,
  nav,
  categories,
  donation,
  privacyReport,
  howItWorks,
  howToUse,
  faq,
  tools: tools$1,
  blog,
  footer,
  theme,
  search,
  recentTools,
  feedbackPage,
  supportPage,
  toolPage,
  components,
  privacyPage,
  aboutPage,
  notFound,
  supportFab,
  homepage,
  a11y,
};

const languages = { en, pt, es, fr, de, ru };
function getStaticPaths() {
  return [
    { params: { lang: "en" } },
    { params: { lang: "pt" } },
    { params: { lang: "es" } },
    { params: { lang: "fr" } },
    { params: { lang: "de" } },
    { params: { lang: "ru" } }
  ];
}
function useTranslations(lang) {
  return function t(key) {
    const keys = key.split(".");
    let value = languages[lang];
    for (const k of keys) {
      if (value && typeof value === "object" && k in value) {
        value = value[k];
      } else {
        return key;
      }
    }
    return value;
  };
}

const $$Astro$a = createAstro("https://p3dr-dev.github.io");
const $$ThemeToggle = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$a, $$props, $$slots);
  Astro2.self = $$ThemeToggle;
  const { lang = "pt" } = Astro2.props;
  const t = useTranslations(lang);
  return renderTemplate`${maybeRenderHead()}<button type="button" class="theme-toggle-btn p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"${addAttribute(t("theme.toggle"), "aria-label")}> <svg class="w-6 h-6 hidden dark:block" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"></path></svg> <svg class="w-6 h-6 block dark:hidden" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707 7.07zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" fill-rule="evenodd" clip-rule="evenodd"></path></svg> </button>`;
}, "/home/runner/work/webutilio/webutilio/src/components/ThemeToggle.astro", void 0);

const tools = [
  {
    id: "background-remover",
    category: "images",
    slugs: {
      pt: "remover-fundo",
      en: "background-remover",
      es: "remover-fondo",
      fr: "supprimer-arriere-plan",
      de: "hintergrund-entfernen",
      ru: "udalenie-fona"
    },
    icon: "🖼️",
    keywords: ["remove background", "transparent png", "remover fundo", "fundo transparente", "ai", "ia"]
  },
  {
    id: "file-decompressor",
    category: "files",
    slugs: {
      pt: "descompactar-arquivo",
      en: "file-decompressor",
      es: "descomprimir-archivo",
      fr: "decompresser-fichier",
      de: "datei-dekomprimieren",
      ru: "dekompressiya-faylov"
    },
    icon: "📦",
    keywords: ["unzip", "untar", "descompactar", "extrair", "zip extractor", "tar extractor"]
  },
  {
    id: "media-compressor",
    category: "media",
    slugs: {
      pt: "comprimir-midia",
      en: "media-compressor",
      es: "comprimir-multimedia",
      fr: "compresser-media",
      de: "medien-komprimieren",
      ru: "kompressiya-media"
    },
    icon: "🗜️",
    keywords: ["compress video", "compress image", "comprimir video", "comprimir imagem", "ffmpeg", "reduce size"]
  },
  {
    id: "file-encryptor",
    category: "files",
    slugs: {
      pt: "criptografar-arquivo",
      en: "file-encryptor",
      es: "cifrar-archivo",
      fr: "chiffrer-fichier",
      de: "datei-verschluesseln",
      ru: "shifrovanie-faylov"
    },
    icon: "🔒",
    keywords: ["encrypt file", "decrypt file", "criptografar", "descriptografar", "aes-256", "security"]
  },
  {
    id: "hash-generator",
    category: "text",
    slugs: {
      pt: "gerador-hash",
      en: "hash-generator",
      es: "generador-hash",
      fr: "generateur-hash",
      de: "hash-generator",
      ru: "generator-kheshey"
    },
    icon: "🔢",
    keywords: ["sha-256", "hash generator", "checksum", "verificar arquivo", "verify file"]
  },
  {
    id: "file-compressor",
    category: "files",
    slugs: {
      pt: "comprimir-arquivo",
      en: "file-compressor",
      es: "comprimir-archivo",
      fr: "compresser-fichier",
      de: "datei-komprimieren",
      ru: "szhatie-faylov"
    },
    icon: "📁",
    keywords: ["create zip", "compress files", "criar zip", "comprimir arquivos", "zip maker"]
  },
  {
    id: "word-counter",
    category: "text",
    slugs: {
      pt: "contador-palavras",
      en: "word-counter",
      es: "contador-palabras",
      fr: "compteur-mots",
      de: "wort-zaehler",
      ru: "schyotchik-slov"
    },
    icon: "📝",
    keywords: ["word counter", "character counter", "contador de palavras", "contador de caracteres", "stats"]
  },
  {
    id: "file-converter",
    category: "converters",
    slugs: {
      pt: "conversor-arquivos",
      en: "file-converter",
      es: "convertidor-archivos",
      fr: "convertisseur-fichiers",
      de: "datei-konverter",
      ru: "konvertor-faylov"
    },
    icon: "🔄",
    keywords: ["convert image", "convert pdf", "converter imagem", "converter pdf", "json to csv", "format conversion"]
  },
  {
    id: "image-resizer",
    category: "images",
    slugs: {
      pt: "redimensionar-imagem",
      en: "image-resizer",
      es: "redimensionar-imagen",
      fr: "redimensionner-image",
      de: "bild-groesse-aendern",
      ru: "izmenenie-razmera-izobrazheniy"
    },
    icon: "📏",
    keywords: ["resize image", "redimensionar imagem", "change resolution", "mudar resolução", "pixels"]
  },
  {
    id: "json-formatter",
    category: "text",
    slugs: {
      pt: "formatador-json",
      en: "json-formatter",
      es: "formateador-json",
      fr: "formatteur-json",
      de: "json-formatter",
      ru: "json-formatirovshchik"
    },
    icon: "{}",
    keywords: ["json formatter", "json validator", "json beautifier", "formatar json", "validar json"]
  },
  {
    id: "qr-generator",
    category: "converters",
    slugs: {
      pt: "gerador-qrcode",
      en: "qr-generator",
      es: "generador-qr",
      fr: "generateur-qr",
      de: "qr-generator",
      ru: "qr-generator"
    },
    icon: "📱",
    keywords: ["qr code generator", "create qr code", "gerador qr code", "criar qr code", "qrcode"]
  },
  {
    id: "exif-extractor",
    category: "images",
    slugs: {
      pt: "extrator-exif",
      en: "exif-extractor",
      es: "extractor-exif",
      fr: "extracteur-exif",
      de: "exif-extraktor",
      ru: "izvlechenie-exif"
    },
    icon: "ℹ️",
    keywords: ["exif reader", "read metadata", "ler metadados", "gps photos", "camera info"]
  },
  {
    id: "password-generator",
    category: "generators",
    slugs: {
      pt: "gerador-senha",
      en: "password-generator",
      es: "generador-contrasena",
      fr: "generateur-mot-de-passe",
      de: "passwort-generator",
      ru: "generator-paroley"
    },
    icon: "🔑",
    keywords: ["password generator", "strong password", "gerador de senha", "senha segura", "random password"]
  },
  {
    id: "base64-tool",
    category: "text",
    slugs: {
      pt: "base64",
      en: "base64",
      es: "base64",
      fr: "base64",
      de: "base64",
      ru: "base64-instrument"
    },
    icon: "🔐",
    keywords: ["base64 encode", "base64 decode", "base64 converter", "codificar base64", "decodificar base64"]
  },
  {
    id: "uuid-generator",
    category: "generators",
    slugs: {
      pt: "gerador-uuid",
      en: "uuid-generator",
      es: "generador-uuid",
      fr: "generateur-uuid",
      de: "uuid-generator",
      ru: "uuid-generator"
    },
    icon: "🆔",
    keywords: ["uuid generator", "uuid v4", "gerador uuid", "unique id", ".randomUUID"]
  },
  {
    id: "timestamp-converter",
    category: "text",
    slugs: {
      pt: "conversor-timestamp",
      en: "timestamp-converter",
      es: "convertidor-timestamp",
      fr: "convertisseur-timestamp",
      de: "timestamp-konverter",
      ru: "konvertor-vremeni"
    },
    icon: "⏱️",
    keywords: ["unix timestamp", "timestamp converter", "epoch converter", "converter timestamp", "unix time"]
  },
  {
    id: "lorem-generator",
    category: "text",
    slugs: {
      pt: "gerador-lorem",
      en: "lorem-generator",
      es: "generador-lorem",
      fr: "generateur-lorem",
      de: "lorem-generator",
      ru: "generator-lorem"
    },
    icon: "📄",
    keywords: ["lorem ipsum", "placeholder text", "lorem gerador", "texto placeholder", "dummy text"]
  },
  {
    id: "case-converter",
    category: "text",
    slugs: {
      pt: "conversor-caso",
      en: "case-converter",
      es: "convertidor-mayusculas",
      fr: "convertisseur-casse",
      de: "gross-klein-schreibung",
      ru: "konvertor-registra"
    },
    icon: "🔤",
    keywords: ["case converter", "camelcase", "snakecase", "converter caixa", "uppercase lowercase"]
  },
  {
    id: "color-picker",
    category: "generators",
    slugs: {
      pt: "seletor-cor",
      en: "color-picker",
      es: "selector-color",
      fr: "selecteur-couleur",
      de: "farbauswahl",
      ru: "vybor-tsveta"
    },
    icon: "🎨",
    keywords: ["color picker", "hex color", "rgb color", "seletor de cores", "cor hexadecimal"]
  },
  {
    id: "markdown-preview",
    category: "text",
    slugs: {
      pt: "preview-markdown",
      en: "markdown-preview",
      es: "vista-markdown",
      fr: "apercu-markdown",
      de: "markdown-vorschau",
      ru: "prosmotr-markdown"
    },
    icon: "📑",
    keywords: ["markdown preview", "markdown editor", "preview markdown", "editor markdown", "md preview"]
  },
  {
    id: "jwt-decoder",
    category: "text",
    slugs: {
      pt: "jwt-decoder",
      en: "jwt-decoder",
      es: "jwt-decoder",
      fr: "jwt-decoder",
      de: "jwt-decoder",
      ru: "jwt-decoder"
    },
    icon: "🔑",
    keywords: ["jwt", "token", "json web token", "decode jwt", "jwt payload", "jwt header"]
  },
  {
    id: "regex-tester",
    category: "text",
    slugs: {
      pt: "regex-tester",
      en: "regex-tester",
      es: "regex-tester",
      fr: "regex-tester",
      de: "regex-tester",
      ru: "regex-tester"
    },
    icon: "🔍",
    keywords: ["regex", "regular expression", "pattern", "regex tester", "regexp"]
  },
  {
    id: "text-diff",
    category: "text",
    slugs: {
      pt: "text-diff",
      en: "text-diff",
      es: "text-diff",
      fr: "text-diff",
      de: "text-diff",
      ru: "text-diff"
    },
    icon: "📊",
    keywords: ["diff", "compare text", "text diff", "compare", "difference", "side by side"]
  }
];

const pageSlugs = {
  about: { en: "about", pt: "sobre", es: "sobre", fr: "a-propos", de: "ueber-uns", ru: "o-nas" },
  privacy: { en: "privacy-policy", pt: "politica-privacidade", es: "politica-privacidad", fr: "politique-confidentialite", de: "datenschutzrichtlinie", ru: "politika-konfidencialnosti" },
  support: { en: "support", pt: "apoie", es: "apoyar", fr: "soutenir", de: "unterstuetzen", ru: "podderzhat" },
  feedback: { en: "feedback", pt: "feedback", es: "feedback", fr: "retour", de: "feedback", ru: "obratnaya-svyaz" }
};
const toolBasePath = {
  en: "tools",
  pt: "ferramentas",
  es: "herramientas",
  fr: "outils",
  de: "werkzeuge",
  ru: "instrumenty"
};
const langLocale = {
  en: "en-US",
  pt: "pt-BR",
  es: "es-ES",
  fr: "fr-FR",
  de: "de-DE",
  ru: "ru-RU"
};
const ogLocale = {
  en: "en_US",
  pt: "pt_BR",
  es: "es_ES",
  fr: "fr_FR",
  de: "de_DE",
  ru: "ru_RU"
};
const allLangs = ["en", "pt", "es", "fr", "de", "ru"];

const CONTENT_IMAGE_FLAG = "astroContentImageFlag";
const IMAGE_IMPORT_PREFIX = "__ASTRO_IMAGE_";

const VALID_INPUT_FORMATS = [
  "jpeg",
  "jpg",
  "png",
  "tiff",
  "webp",
  "gif",
  "svg",
  "avif"
];
const VALID_SUPPORTED_FORMATS = [
  "jpeg",
  "jpg",
  "png",
  "tiff",
  "webp",
  "gif",
  "svg",
  "avif"
];
const DEFAULT_OUTPUT_FORMAT = "webp";
const DEFAULT_HASH_PROPS = [
  "src",
  "width",
  "height",
  "format",
  "quality",
  "fit",
  "position",
  "background"
];

function imageSrcToImportId(imageSrc, filePath) {
  imageSrc = removeBase(imageSrc, IMAGE_IMPORT_PREFIX);
  if (isRemotePath(imageSrc)) {
    return;
  }
  const ext = imageSrc.split(".").at(-1)?.toLowerCase();
  if (!ext || !VALID_INPUT_FORMATS.includes(ext)) {
    return;
  }
  const params = new URLSearchParams(CONTENT_IMAGE_FLAG);
  if (filePath) {
    params.set("importer", filePath);
  }
  return `${imageSrc}?${params.toString()}`;
}

class ImmutableDataStore {
  _collections = /* @__PURE__ */ new Map();
  constructor() {
    this._collections = /* @__PURE__ */ new Map();
  }
  get(collectionName, key) {
    return this._collections.get(collectionName)?.get(String(key));
  }
  entries(collectionName) {
    const collection = this._collections.get(collectionName) ?? /* @__PURE__ */ new Map();
    return [...collection.entries()];
  }
  values(collectionName) {
    const collection = this._collections.get(collectionName) ?? /* @__PURE__ */ new Map();
    return [...collection.values()];
  }
  keys(collectionName) {
    const collection = this._collections.get(collectionName) ?? /* @__PURE__ */ new Map();
    return [...collection.keys()];
  }
  has(collectionName, key) {
    const collection = this._collections.get(collectionName);
    if (collection) {
      return collection.has(String(key));
    }
    return false;
  }
  hasCollection(collectionName) {
    return this._collections.has(collectionName);
  }
  collections() {
    return this._collections;
  }
  /**
   * Attempts to load a DataStore from the virtual module.
   * This only works in Vite.
   */
  static async fromModule() {
    try {
      const data = await import('./_astro_data-layer-content.CtX5Ay9e.js');
      if (data.default instanceof Map) {
        return ImmutableDataStore.fromMap(data.default);
      }
      const map = devalue.unflatten(data.default);
      return ImmutableDataStore.fromMap(map);
    } catch {
    }
    return new ImmutableDataStore();
  }
  static async fromMap(data) {
    const store = new ImmutableDataStore();
    store._collections = data;
    return store;
  }
}
function dataStoreSingleton() {
  let instance = void 0;
  return {
    get: async () => {
      if (!instance) {
        instance = ImmutableDataStore.fromModule();
      }
      return instance;
    },
    set: (store) => {
      instance = store;
    }
  };
}
const globalDataStore = dataStoreSingleton();

const __vite_import_meta_env__ = {"ASSETS_PREFIX": undefined, "BASE_URL": "/webutilio", "DEV": false, "MODE": "production", "PROD": true, "PUBLIC_ADSENSE_CLIENT": "ca-pub-7123756460622524", "SITE": "https://p3dr-dev.github.io", "SSR": true};
function createCollectionToGlobResultMap({
  globResult,
  contentDir
}) {
  const collectionToGlobResultMap = {};
  for (const key in globResult) {
    const keyRelativeToContentDir = key.replace(new RegExp(`^${contentDir}`), "");
    const segments = keyRelativeToContentDir.split("/");
    if (segments.length <= 1) continue;
    const collection = segments[0];
    collectionToGlobResultMap[collection] ??= {};
    collectionToGlobResultMap[collection][key] = globResult[key];
  }
  return collectionToGlobResultMap;
}
z.object({
  tags: z.array(z.string()).optional(),
  lastModified: z.date().optional()
});
function createGetCollection({
  contentCollectionToEntryMap,
  dataCollectionToEntryMap,
  getRenderEntryImport,
  cacheEntriesByCollection,
  liveCollections
}) {
  return async function getCollection(collection, filter) {
    if (collection in liveCollections) {
      throw new AstroError({
        ...UnknownContentCollectionError,
        message: `Collection "${collection}" is a live collection. Use getLiveCollection() instead of getCollection().`
      });
    }
    const hasFilter = typeof filter === "function";
    const store = await globalDataStore.get();
    let type;
    if (collection in contentCollectionToEntryMap) {
      type = "content";
    } else if (collection in dataCollectionToEntryMap) {
      type = "data";
    } else if (store.hasCollection(collection)) {
      const { default: imageAssetMap } = await import('./content-assets.DleWbedO.js');
      const result = [];
      for (const rawEntry of store.values(collection)) {
        const data = updateImageReferencesInData(rawEntry.data, rawEntry.filePath, imageAssetMap);
        let entry = {
          ...rawEntry,
          data,
          collection
        };
        if (entry.legacyId) {
          entry = emulateLegacyEntry(entry);
        }
        if (hasFilter && !filter(entry)) {
          continue;
        }
        result.push(entry);
      }
      return result;
    } else {
      console.warn(
        `The collection ${JSON.stringify(
          collection
        )} does not exist or is empty. Please check your content config file for errors.`
      );
      return [];
    }
    const lazyImports = Object.values(
      type === "content" ? contentCollectionToEntryMap[collection] : dataCollectionToEntryMap[collection]
    );
    let entries = [];
    if (!Object.assign(__vite_import_meta_env__, { _: process.env._ })?.DEV && cacheEntriesByCollection.has(collection)) {
      entries = cacheEntriesByCollection.get(collection);
    } else {
      const limit = pLimit(10);
      entries = await Promise.all(
        lazyImports.map(
          (lazyImport) => limit(async () => {
            const entry = await lazyImport();
            return type === "content" ? {
              id: entry.id,
              slug: entry.slug,
              body: entry.body,
              collection: entry.collection,
              data: entry.data,
              async render() {
                return render({
                  collection: entry.collection,
                  id: entry.id,
                  renderEntryImport: await getRenderEntryImport(collection, entry.slug)
                });
              }
            } : {
              id: entry.id,
              collection: entry.collection,
              data: entry.data
            };
          })
        )
      );
      cacheEntriesByCollection.set(collection, entries);
    }
    if (hasFilter) {
      return entries.filter(filter);
    } else {
      return entries.slice();
    }
  };
}
function emulateLegacyEntry({ legacyId, ...entry }) {
  const legacyEntry = {
    ...entry,
    id: legacyId,
    slug: entry.id
  };
  return {
    ...legacyEntry,
    // Define separately so the render function isn't included in the object passed to `renderEntry()`
    render: () => renderEntry(legacyEntry)
  };
}
const CONTENT_LAYER_IMAGE_REGEX = /__ASTRO_IMAGE_="([^"]+)"/g;
async function updateImageReferencesInBody(html, fileName) {
  const { default: imageAssetMap } = await import('./content-assets.DleWbedO.js');
  const imageObjects = /* @__PURE__ */ new Map();
  const { getImage } = await Promise.resolve().then(() => _astro_assets);
  for (const [_full, imagePath] of html.matchAll(CONTENT_LAYER_IMAGE_REGEX)) {
    try {
      const decodedImagePath = JSON.parse(imagePath.replaceAll("&#x22;", '"'));
      let image;
      if (URL.canParse(decodedImagePath.src)) {
        image = await getImage(decodedImagePath);
      } else {
        const id = imageSrcToImportId(decodedImagePath.src, fileName);
        const imported = imageAssetMap.get(id);
        if (!id || imageObjects.has(id) || !imported) {
          continue;
        }
        image = await getImage({ ...decodedImagePath, src: imported });
      }
      imageObjects.set(imagePath, image);
    } catch {
      throw new Error(`Failed to parse image reference: ${imagePath}`);
    }
  }
  return html.replaceAll(CONTENT_LAYER_IMAGE_REGEX, (full, imagePath) => {
    const image = imageObjects.get(imagePath);
    if (!image) {
      return full;
    }
    const { index, ...attributes } = image.attributes;
    return Object.entries({
      ...attributes,
      src: image.src,
      srcset: image.srcSet.attribute,
      // This attribute is used by the toolbar audit
      ...Object.assign(__vite_import_meta_env__, { _: process.env._ }).DEV ? { "data-image-component": "true" } : {}
    }).map(([key, value]) => value ? `${key}="${escape(value)}"` : "").join(" ");
  });
}
function updateImageReferencesInData(data, fileName, imageAssetMap) {
  return new Traverse(data).map(function(ctx, val) {
    if (typeof val === "string" && val.startsWith(IMAGE_IMPORT_PREFIX)) {
      const src = val.replace(IMAGE_IMPORT_PREFIX, "");
      const id = imageSrcToImportId(src, fileName);
      if (!id) {
        ctx.update(src);
        return;
      }
      const imported = imageAssetMap?.get(id);
      if (imported) {
        ctx.update(imported);
      } else {
        ctx.update(src);
      }
    }
  });
}
async function renderEntry(entry) {
  if (!entry) {
    throw new AstroError(RenderUndefinedEntryError);
  }
  if ("render" in entry && !("legacyId" in entry)) {
    return entry.render();
  }
  if (entry.deferredRender) {
    try {
      const { default: contentModules } = await import('./content-modules.Dz-S_Wwv.js');
      const renderEntryImport = contentModules.get(entry.filePath);
      return render({
        collection: "",
        id: entry.id,
        renderEntryImport
      });
    } catch (e) {
      console.error(e);
    }
  }
  const html = entry?.rendered?.metadata?.imagePaths?.length && entry.filePath ? await updateImageReferencesInBody(entry.rendered.html, entry.filePath) : entry?.rendered?.html;
  const Content = createComponent(() => renderTemplate`${unescapeHTML(html)}`);
  return {
    Content,
    headings: entry?.rendered?.metadata?.headings ?? [],
    remarkPluginFrontmatter: entry?.rendered?.metadata?.frontmatter ?? {}
  };
}
async function render({
  collection,
  id,
  renderEntryImport
}) {
  const UnexpectedRenderError = new AstroError({
    ...UnknownContentCollectionError,
    message: `Unexpected error while rendering ${String(collection)} → ${String(id)}.`
  });
  if (typeof renderEntryImport !== "function") throw UnexpectedRenderError;
  const baseMod = await renderEntryImport();
  if (baseMod == null || typeof baseMod !== "object") throw UnexpectedRenderError;
  const { default: defaultMod } = baseMod;
  if (isPropagatedAssetsModule(defaultMod)) {
    const { collectedStyles, collectedLinks, collectedScripts, getMod } = defaultMod;
    if (typeof getMod !== "function") throw UnexpectedRenderError;
    const propagationMod = await getMod();
    if (propagationMod == null || typeof propagationMod !== "object") throw UnexpectedRenderError;
    const Content = createComponent({
      factory(result, baseProps, slots) {
        let styles = "", links = "", scripts = "";
        if (Array.isArray(collectedStyles)) {
          styles = collectedStyles.map((style) => {
            return renderUniqueStylesheet(result, {
              type: "inline",
              content: style
            });
          }).join("");
        }
        if (Array.isArray(collectedLinks)) {
          links = collectedLinks.map((link) => {
            return renderUniqueStylesheet(result, {
              type: "external",
              src: isRemotePath(link) ? link : prependForwardSlash(link)
            });
          }).join("");
        }
        if (Array.isArray(collectedScripts)) {
          scripts = collectedScripts.map((script) => renderScriptElement(script)).join("");
        }
        let props = baseProps;
        if (id.endsWith("mdx")) {
          props = {
            components: propagationMod.components ?? {},
            ...baseProps
          };
        }
        return createHeadAndContent(
          unescapeHTML(styles + links + scripts),
          renderTemplate`${renderComponent(
            result,
            "Content",
            propagationMod.Content,
            props,
            slots
          )}`
        );
      },
      propagation: "self"
    });
    return {
      Content,
      headings: propagationMod.getHeadings?.() ?? [],
      remarkPluginFrontmatter: propagationMod.frontmatter ?? {}
    };
  } else if (baseMod.Content && typeof baseMod.Content === "function") {
    return {
      Content: baseMod.Content,
      headings: baseMod.getHeadings?.() ?? [],
      remarkPluginFrontmatter: baseMod.frontmatter ?? {}
    };
  } else {
    throw UnexpectedRenderError;
  }
}
function isPropagatedAssetsModule(module) {
  return typeof module === "object" && module != null && "__astroPropagation" in module;
}

// astro-head-inject

const liveCollections = {};

const contentDir = '/src/content/';

const contentEntryGlob = "";
const contentCollectionToEntryMap = createCollectionToGlobResultMap({
	globResult: contentEntryGlob,
	contentDir,
});

const dataEntryGlob = "";
const dataCollectionToEntryMap = createCollectionToGlobResultMap({
	globResult: dataEntryGlob,
	contentDir,
});
createCollectionToGlobResultMap({
	globResult: { ...contentEntryGlob, ...dataEntryGlob },
	contentDir,
});

let lookupMap = {};
lookupMap = {};

new Set(Object.keys(lookupMap));

function createGlobLookup(glob) {
	return async (collection, lookupId) => {
		const filePath = lookupMap[collection]?.entries[lookupId];

		if (!filePath) return undefined;
		return glob[collection][filePath];
	};
}

const renderEntryGlob = "";
const collectionToRenderEntryMap = createCollectionToGlobResultMap({
	globResult: renderEntryGlob,
	contentDir,
});

const cacheEntriesByCollection = new Map();
const getCollection = createGetCollection({
	contentCollectionToEntryMap,
	dataCollectionToEntryMap,
	getRenderEntryImport: createGlobLookup(collectionToRenderEntryMap),
	cacheEntriesByCollection,
	liveCollections,
});

function estimateReadingTime(body) {
  const wordsPerMinute = 200;
  const words = body.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}
function extractHeadings(body) {
  const headings = [];
  const regex = /^(#{2,3})\s+(.+)$/gm;
  let match;
  while ((match = regex.exec(body)) !== null) {
    const depth = match[1].length;
    const text = match[2].trim();
    const slug = text.toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").trim();
    headings.push({ depth, slug, text });
  }
  return headings;
}

function getReadingTime(body) {
  return estimateReadingTime(body);
}
function getHeadings(body) {
  return extractHeadings(body);
}
async function getBlogPosts(lang) {
  const posts = await getCollection("blog");
  const all = posts;
  if (lang) {
    return all.filter((p) => p.data.lang === lang);
  }
  return all;
}
async function renderBlogPost(post) {
  return renderEntry(post);
}
async function getPostAlternates(post) {
  const slug = getPostSlug(post);
  const all = await getBlogPosts();
  const alternates = {};
  for (const p of all) {
    if (getPostSlug(p) === slug) {
      alternates[p.data.lang] = `/${p.data.lang}/blog/${slug}/`;
    }
  }
  return alternates;
}
function getPostSlug(post) {
  const parts = post.id.split("/");
  return parts.length > 1 ? parts.slice(1).join("/") : post.id;
}

const $$Astro$9 = createAstro("https://p3dr-dev.github.io");
const $$LanguageSwitcher = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$9, $$props, $$slots);
  Astro2.self = $$LanguageSwitcher;
  const { lang } = Astro2.props;
  const t = useTranslations(lang);
  const { pathname } = Astro2.url;
  const basePath = "/webutilio".replace(/\/+$/, "");
  const logicalPath = basePath && pathname.startsWith(basePath) ? pathname.slice(basePath.length) || "/" : pathname;
  const logicalParts = logicalPath.split("/").filter(Boolean);
  const blogPostSlug = logicalParts[1] === "blog" && logicalParts.length > 2 ? logicalParts.slice(2).join("/") : null;
  const blogLangs = blogPostSlug ? new Set((await getBlogPosts()).filter((post) => getPostSlug(post) === blogPostSlug).map((post) => post.data.lang)) : null;
  const langLabels = { en: "EN", pt: "PT", es: "ES", fr: "FR", de: "DE", ru: "RU" };
  const langNames = { en: "English", pt: "Português", es: "Español", fr: "Français", de: "Deutsch", ru: "Русский" };
  const getTargetPath = (targetLang) => {
    if (targetLang === lang) return "#";
    const parts = logicalPath.split("/").filter(Boolean);
    const currentLang = parts[0];
    if (parts.length >= 3 && allLangs.includes(currentLang)) {
      const currentSlug = parts[2];
      const tool = tools.find((t2) => Object.values(t2.slugs).includes(currentSlug));
      if (tool) {
        return withBase(`/${targetLang}/${toolBasePath[targetLang]}/${tool.slugs[targetLang]}`);
      }
    }
    if (parts.length === 2 && allLangs.includes(currentLang)) {
      const isToolBase = Object.values(toolBasePath).includes(parts[1]);
      if (isToolBase) {
        return withBase(`/${targetLang}/${toolBasePath[targetLang]}/`);
      }
    }
    if (parts.length === 2 && allLangs.includes(currentLang)) {
      const slug = parts[1];
      const pageKey = Object.keys(pageSlugs).find(
        (key) => Object.values(pageSlugs[key]).includes(slug)
      );
      if (pageKey) {
        return withBase(`/${targetLang}/${pageSlugs[pageKey][targetLang]}`);
      }
    }
    if (parts.length >= 2 && parts[1] === "blog") {
      if (blogPostSlug && blogLangs && !blogLangs.has(targetLang)) {
        return withBase(`/${targetLang}/blog`);
      }
      return withBase(`/${targetLang}/blog${parts.length > 2 ? "/" + parts.slice(2).join("/") : ""}`);
    }
    const pathWithoutLang = allLangs.some((l) => logicalPath.startsWith(`/${l}`)) ? "/" + parts.slice(1).join("/") : logicalPath;
    return withBase(`/${targetLang}${pathWithoutLang}`);
  };
  return renderTemplate`${maybeRenderHead()}<div class="flex items-center space-x-1 border border-gray-300 dark:border-gray-600 rounded-full p-1" role="group"${addAttribute(t("a11y.languageSelector"), "aria-label")}> ${allLangs.map((l) => renderTemplate`<a${addAttribute(getTargetPath(l), "href")}${addAttribute(`${t("a11y.switchTo")} ${langNames[l]}`, "aria-label")}${addAttribute(lang === l ? "page" : void 0, "aria-current")}${addAttribute([
    "px-2 py-1 text-xs font-medium rounded-full transition-colors",
    lang === l ? "bg-purple-500 text-white cursor-default" : "hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400"
  ], "class:list")}> ${langLabels[l]} </a>`)} </div>`;
}, "/home/runner/work/webutilio/webutilio/src/components/LanguageSwitcher.astro", void 0);

const DEFAULT_RESOLUTIONS = [
  640,
  // older and lower-end phones
  750,
  // iPhone 6-8
  828,
  // iPhone XR/11
  960,
  // older horizontal phones
  1080,
  // iPhone 6-8 Plus
  1280,
  // 720p
  1668,
  // Various iPads
  1920,
  // 1080p
  2048,
  // QXGA
  2560,
  // WQXGA
  3200,
  // QHD+
  3840,
  // 4K
  4480,
  // 4.5K
  5120,
  // 5K
  6016
  // 6K
];
const LIMITED_RESOLUTIONS = [
  640,
  // older and lower-end phones
  750,
  // iPhone 6-8
  828,
  // iPhone XR/11
  1080,
  // iPhone 6-8 Plus
  1280,
  // 720p
  1668,
  // Various iPads
  2048,
  // QXGA
  2560
  // WQXGA
];
const getWidths = ({
  width,
  layout,
  breakpoints = DEFAULT_RESOLUTIONS,
  originalWidth
}) => {
  const smallerThanOriginal = (w) => !originalWidth || w <= originalWidth;
  if (layout === "full-width") {
    return breakpoints.filter(smallerThanOriginal);
  }
  if (!width) {
    return [];
  }
  const doubleWidth = width * 2;
  const maxSize = originalWidth ? Math.min(doubleWidth, originalWidth) : doubleWidth;
  if (layout === "fixed") {
    return originalWidth && width > originalWidth ? [originalWidth] : [width, maxSize];
  }
  if (layout === "constrained") {
    return [
      // Always include the image at 1x and 2x the specified width
      width,
      doubleWidth,
      ...breakpoints
    ].filter((w) => w <= maxSize).sort((a, b) => a - b);
  }
  return [];
};
const getSizesAttribute = ({
  width,
  layout
}) => {
  if (!width || !layout) {
    return void 0;
  }
  switch (layout) {
    // If screen is wider than the max size then image width is the max size,
    // otherwise it's the width of the screen
    case "constrained":
      return `(min-width: ${width}px) ${width}px, 100vw`;
    // Image is always the same width, whatever the size of the screen
    case "fixed":
      return `${width}px`;
    // Image is always the width of the screen
    case "full-width":
      return `100vw`;
    case "none":
    default:
      return void 0;
  }
};

function isESMImportedImage(src) {
  return typeof src === "object" || typeof src === "function" && "src" in src;
}
function isRemoteImage(src) {
  return typeof src === "string";
}
async function resolveSrc(src) {
  if (typeof src === "object" && "then" in src) {
    const resource = await src;
    return resource.default ?? resource;
  }
  return src;
}

function isLocalService(service) {
  if (!service) {
    return false;
  }
  return "transform" in service;
}
function parseQuality(quality) {
  let result = parseInt(quality);
  if (Number.isNaN(result)) {
    return quality;
  }
  return result;
}
const sortNumeric = (a, b) => a - b;
function verifyOptions(options) {
  if (!options.src || !isRemoteImage(options.src) && !isESMImportedImage(options.src)) {
    throw new AstroError({
      ...ExpectedImage,
      message: ExpectedImage.message(
        JSON.stringify(options.src),
        typeof options.src,
        JSON.stringify(options, (_, v) => v === void 0 ? null : v)
      )
    });
  }
  if (!isESMImportedImage(options.src)) {
    if (options.src.startsWith("/@fs/") || !isRemotePath(options.src) && !options.src.startsWith("/")) {
      throw new AstroError({
        ...LocalImageUsedWrongly,
        message: LocalImageUsedWrongly.message(options.src)
      });
    }
    let missingDimension;
    if (!options.width && !options.height) {
      missingDimension = "both";
    } else if (!options.width && options.height) {
      missingDimension = "width";
    } else if (options.width && !options.height) {
      missingDimension = "height";
    }
    if (missingDimension) {
      throw new AstroError({
        ...MissingImageDimension,
        message: MissingImageDimension.message(missingDimension, options.src)
      });
    }
  } else {
    if (!VALID_SUPPORTED_FORMATS.includes(options.src.format)) {
      throw new AstroError({
        ...UnsupportedImageFormat,
        message: UnsupportedImageFormat.message(
          options.src.format,
          options.src.src,
          VALID_SUPPORTED_FORMATS
        )
      });
    }
    if (options.widths && options.densities) {
      throw new AstroError(IncompatibleDescriptorOptions);
    }
    if (options.src.format === "svg" && options.format !== "svg" || options.src.format !== "svg" && options.format === "svg") {
      throw new AstroError(UnsupportedImageConversion);
    }
  }
}
const baseService = {
  validateOptions(options) {
    if (isESMImportedImage(options.src) && options.src.format === "svg") {
      options.format = "svg";
    }
    verifyOptions(options);
    if (!options.format) {
      options.format = DEFAULT_OUTPUT_FORMAT;
    }
    if (options.width) options.width = Math.round(options.width);
    if (options.height) options.height = Math.round(options.height);
    if (options.layout && options.width && options.height) {
      options.fit ??= "cover";
      delete options.layout;
    }
    if (options.fit === "none") {
      delete options.fit;
    }
    return options;
  },
  getHTMLAttributes(options) {
    const { targetWidth, targetHeight } = getTargetDimensions(options);
    const {
      src,
      width,
      height,
      format,
      quality,
      densities,
      widths,
      formats,
      layout,
      priority,
      fit,
      position,
      background,
      ...attributes
    } = options;
    return {
      ...attributes,
      width: targetWidth,
      height: targetHeight,
      loading: attributes.loading ?? "lazy",
      decoding: attributes.decoding ?? "async"
    };
  },
  getSrcSet(options) {
    const { targetWidth, targetHeight } = getTargetDimensions(options);
    const aspectRatio = targetWidth / targetHeight;
    const { widths, densities } = options;
    const targetFormat = options.format ?? DEFAULT_OUTPUT_FORMAT;
    let transformedWidths = (widths ?? []).sort(sortNumeric);
    let imageWidth = options.width;
    let maxWidth = Infinity;
    if (isESMImportedImage(options.src)) {
      imageWidth = options.src.width;
      maxWidth = imageWidth;
      if (transformedWidths.length > 0 && transformedWidths.at(-1) > maxWidth) {
        transformedWidths = transformedWidths.filter((width) => width <= maxWidth);
        transformedWidths.push(maxWidth);
      }
    }
    transformedWidths = Array.from(new Set(transformedWidths));
    const {
      width: transformWidth,
      height: transformHeight,
      ...transformWithoutDimensions
    } = options;
    let allWidths = [];
    if (densities) {
      const densityValues = densities.map((density) => {
        if (typeof density === "number") {
          return density;
        } else {
          return parseFloat(density);
        }
      });
      const densityWidths = densityValues.sort(sortNumeric).map((density) => Math.round(targetWidth * density));
      allWidths = densityWidths.map((width, index) => ({
        width,
        descriptor: `${densityValues[index]}x`
      }));
    } else if (transformedWidths.length > 0) {
      allWidths = transformedWidths.map((width) => ({
        width,
        descriptor: `${width}w`
      }));
    }
    return allWidths.map(({ width, descriptor }) => {
      const height = Math.round(width / aspectRatio);
      const transform = { ...transformWithoutDimensions, width, height };
      return {
        transform,
        descriptor,
        attributes: {
          type: `image/${targetFormat}`
        }
      };
    });
  },
  getURL(options, imageConfig) {
    const searchParams = new URLSearchParams();
    if (isESMImportedImage(options.src)) {
      searchParams.append("href", options.src.src);
    } else if (isRemoteAllowed(options.src, imageConfig)) {
      searchParams.append("href", options.src);
    } else {
      return options.src;
    }
    const params = {
      w: "width",
      h: "height",
      q: "quality",
      f: "format",
      fit: "fit",
      position: "position",
      background: "background"
    };
    Object.entries(params).forEach(([param, key]) => {
      options[key] && searchParams.append(param, options[key].toString());
    });
    const imageEndpoint = joinPaths("/webutilio", imageConfig.endpoint.route);
    let url = `${imageEndpoint}?${searchParams}`;
    if (imageConfig.assetQueryParams) {
      const assetQueryString = imageConfig.assetQueryParams.toString();
      if (assetQueryString) {
        url += "&" + assetQueryString;
      }
    }
    return url;
  },
  parseURL(url) {
    const params = url.searchParams;
    if (!params.has("href")) {
      return void 0;
    }
    const transform = {
      src: params.get("href"),
      width: params.has("w") ? parseInt(params.get("w")) : void 0,
      height: params.has("h") ? parseInt(params.get("h")) : void 0,
      format: params.get("f"),
      quality: params.get("q"),
      fit: params.get("fit"),
      position: params.get("position") ?? void 0,
      background: params.get("background") ?? void 0
    };
    return transform;
  }
};
function getTargetDimensions(options) {
  let targetWidth = options.width;
  let targetHeight = options.height;
  if (isESMImportedImage(options.src)) {
    const aspectRatio = options.src.width / options.src.height;
    if (targetHeight && !targetWidth) {
      targetWidth = Math.round(targetHeight * aspectRatio);
    } else if (targetWidth && !targetHeight) {
      targetHeight = Math.round(targetWidth / aspectRatio);
    } else if (!targetWidth && !targetHeight) {
      targetWidth = options.src.width;
      targetHeight = options.src.height;
    }
  }
  return {
    targetWidth,
    targetHeight
  };
}

function isImageMetadata(src) {
  return src.fsPath && !("fsPath" in src);
}

const cssFitValues = ["fill", "contain", "cover", "scale-down"];
function addCSSVarsToStyle(vars, styles) {
  const cssVars = Object.entries(vars).filter(([_, value]) => value !== void 0 && value !== false).map(([key, value]) => `--${key}: ${value};`).join(" ");
  if (!styles) {
    return cssVars;
  }
  const style = typeof styles === "string" ? styles : toStyleString(styles);
  return `${cssVars} ${style}`;
}

const decoder = new TextDecoder();
const toUTF8String = (input, start = 0, end = input.length) => decoder.decode(input.slice(start, end));
const toHexString = (input, start = 0, end = input.length) => input.slice(start, end).reduce((memo, i) => memo + `0${i.toString(16)}`.slice(-2), "");
const getView = (input, offset) => new DataView(input.buffer, input.byteOffset + offset);
const readInt16LE = (input, offset = 0) => getView(input, offset).getInt16(0, true);
const readUInt16BE = (input, offset = 0) => getView(input, offset).getUint16(0, false);
const readUInt16LE = (input, offset = 0) => getView(input, offset).getUint16(0, true);
const readUInt24LE = (input, offset = 0) => {
  const view = getView(input, offset);
  return view.getUint16(0, true) + (view.getUint8(2) << 16);
};
const readInt32LE = (input, offset = 0) => getView(input, offset).getInt32(0, true);
const readUInt32BE = (input, offset = 0) => getView(input, offset).getUint32(0, false);
const readUInt32LE = (input, offset = 0) => getView(input, offset).getUint32(0, true);
const readUInt64 = (input, offset, isBigEndian) => getView(input, offset).getBigUint64(0, !isBigEndian);
const methods = {
  readUInt16BE,
  readUInt16LE,
  readUInt32BE,
  readUInt32LE
};
function readUInt(input, bits, offset = 0, isBigEndian = false) {
  const endian = isBigEndian ? "BE" : "LE";
  const methodName = `readUInt${bits}${endian}`;
  return methods[methodName](input, offset);
}
function readBox(input, offset) {
  if (input.length - offset < 4) return;
  const boxSize = readUInt32BE(input, offset);
  if (input.length - offset < boxSize) return;
  return {
    name: toUTF8String(input, 4 + offset, 8 + offset),
    offset,
    size: boxSize
  };
}
function findBox(input, boxName, currentOffset) {
  while (currentOffset < input.length) {
    const box = readBox(input, currentOffset);
    if (!box) break;
    if (box.name === boxName) return box;
    currentOffset += box.size > 0 ? box.size : 8;
  }
}

const BMP = {
  validate: (input) => toUTF8String(input, 0, 2) === "BM",
  calculate: (input) => ({
    height: Math.abs(readInt32LE(input, 22)),
    width: readUInt32LE(input, 18)
  })
};

const TYPE_ICON = 1;
const SIZE_HEADER$1 = 2 + 2 + 2;
const SIZE_IMAGE_ENTRY = 1 + 1 + 1 + 1 + 2 + 2 + 4 + 4;
function getSizeFromOffset(input, offset) {
  const value = input[offset];
  return value === 0 ? 256 : value;
}
function getImageSize$1(input, imageIndex) {
  const offset = SIZE_HEADER$1 + imageIndex * SIZE_IMAGE_ENTRY;
  return {
    height: getSizeFromOffset(input, offset + 1),
    width: getSizeFromOffset(input, offset)
  };
}
const ICO = {
  validate(input) {
    const reserved = readUInt16LE(input, 0);
    const imageCount = readUInt16LE(input, 4);
    if (reserved !== 0 || imageCount === 0) return false;
    const imageType = readUInt16LE(input, 2);
    return imageType === TYPE_ICON;
  },
  calculate(input) {
    const nbImages = readUInt16LE(input, 4);
    const imageSize = getImageSize$1(input, 0);
    if (nbImages === 1) return imageSize;
    const images = [];
    for (let imageIndex = 0; imageIndex < nbImages; imageIndex += 1) {
      images.push(getImageSize$1(input, imageIndex));
    }
    return {
      width: imageSize.width,
      height: imageSize.height,
      images
    };
  }
};

const TYPE_CURSOR = 2;
const CUR = {
  validate(input) {
    const reserved = readUInt16LE(input, 0);
    const imageCount = readUInt16LE(input, 4);
    if (reserved !== 0 || imageCount === 0) return false;
    const imageType = readUInt16LE(input, 2);
    return imageType === TYPE_CURSOR;
  },
  calculate: (input) => ICO.calculate(input)
};

const DDS = {
  validate: (input) => readUInt32LE(input, 0) === 542327876,
  calculate: (input) => ({
    height: readUInt32LE(input, 12),
    width: readUInt32LE(input, 16)
  })
};

const gifRegexp = /^GIF8[79]a/;
const GIF = {
  validate: (input) => gifRegexp.test(toUTF8String(input, 0, 6)),
  calculate: (input) => ({
    height: readUInt16LE(input, 8),
    width: readUInt16LE(input, 6)
  })
};

const brandMap = {
  avif: "avif",
  avis: "avif",
  // avif-sequence
  mif1: "heif",
  msf1: "heif",
  // heif-sequence
  heic: "heic",
  heix: "heic",
  hevc: "heic",
  // heic-sequence
  hevx: "heic"
  // heic-sequence
};
function detectType(input, start, end) {
  let hasAvif = false;
  let hasHeic = false;
  let hasHeif = false;
  for (let i = start; i <= end; i += 4) {
    const brand = toUTF8String(input, i, i + 4);
    if (brand === "avif" || brand === "avis") hasAvif = true;
    else if (brand === "heic" || brand === "heix" || brand === "hevc" || brand === "hevx") hasHeic = true;
    else if (brand === "mif1" || brand === "msf1") hasHeif = true;
  }
  if (hasAvif) return "avif";
  if (hasHeic) return "heic";
  if (hasHeif) return "heif";
}
const HEIF = {
  validate(input) {
    const boxType = toUTF8String(input, 4, 8);
    if (boxType !== "ftyp") return false;
    const ftypBox = findBox(input, "ftyp", 0);
    if (!ftypBox) return false;
    const brand = toUTF8String(input, ftypBox.offset + 8, ftypBox.offset + 12);
    return brand in brandMap;
  },
  calculate(input) {
    const metaBox = findBox(input, "meta", 0);
    const iprpBox = metaBox && findBox(input, "iprp", metaBox.offset + 12);
    const ipcoBox = iprpBox && findBox(input, "ipco", iprpBox.offset + 8);
    if (!ipcoBox) {
      throw new TypeError("Invalid HEIF, no ipco box found");
    }
    const type = detectType(input, 8, metaBox.offset);
    const images = [];
    let currentOffset = ipcoBox.offset + 8;
    while (currentOffset < ipcoBox.offset + ipcoBox.size) {
      const ispeBox = findBox(input, "ispe", currentOffset);
      if (!ispeBox) break;
      const rawWidth = readUInt32BE(input, ispeBox.offset + 12);
      const rawHeight = readUInt32BE(input, ispeBox.offset + 16);
      const clapBox = findBox(input, "clap", currentOffset);
      let width = rawWidth;
      let height = rawHeight;
      if (clapBox && clapBox.offset < ipcoBox.offset + ipcoBox.size) {
        const cropRight = readUInt32BE(input, clapBox.offset + 12);
        width = rawWidth - cropRight;
      }
      images.push({ height, width });
      currentOffset = ispeBox.offset + ispeBox.size;
    }
    if (images.length === 0) {
      throw new TypeError("Invalid HEIF, no sizes found");
    }
    return {
      width: images[0].width,
      height: images[0].height,
      type,
      ...images.length > 1 ? { images } : {}
    };
  }
};

const SIZE_HEADER = 4 + 4;
const FILE_LENGTH_OFFSET = 4;
const ENTRY_LENGTH_OFFSET = 4;
const ICON_TYPE_SIZE = {
  ICON: 32,
  "ICN#": 32,
  // m => 16 x 16
  "icm#": 16,
  icm4: 16,
  icm8: 16,
  // s => 16 x 16
  "ics#": 16,
  ics4: 16,
  ics8: 16,
  is32: 16,
  s8mk: 16,
  icp4: 16,
  // l => 32 x 32
  icl4: 32,
  icl8: 32,
  il32: 32,
  l8mk: 32,
  icp5: 32,
  ic11: 32,
  // h => 48 x 48
  ich4: 48,
  ich8: 48,
  ih32: 48,
  h8mk: 48,
  // . => 64 x 64
  icp6: 64,
  ic12: 32,
  // t => 128 x 128
  it32: 128,
  t8mk: 128,
  ic07: 128,
  // . => 256 x 256
  ic08: 256,
  ic13: 256,
  // . => 512 x 512
  ic09: 512,
  ic14: 512,
  // . => 1024 x 1024
  ic10: 1024
};
function readImageHeader(input, imageOffset) {
  const imageLengthOffset = imageOffset + ENTRY_LENGTH_OFFSET;
  return [
    toUTF8String(input, imageOffset, imageLengthOffset),
    readUInt32BE(input, imageLengthOffset)
  ];
}
function getImageSize(type) {
  const size = ICON_TYPE_SIZE[type];
  return { width: size, height: size, type };
}
const ICNS = {
  validate: (input) => toUTF8String(input, 0, 4) === "icns",
  calculate(input) {
    const inputLength = input.length;
    const fileLength = readUInt32BE(input, FILE_LENGTH_OFFSET);
    let imageOffset = SIZE_HEADER;
    const images = [];
    while (imageOffset < fileLength && imageOffset < inputLength) {
      const imageHeader = readImageHeader(input, imageOffset);
      const imageSize = getImageSize(imageHeader[0]);
      images.push(imageSize);
      imageOffset += imageHeader[1];
    }
    if (images.length === 0) {
      throw new TypeError("Invalid ICNS, no sizes found");
    }
    return {
      width: images[0].width,
      height: images[0].height,
      ...images.length > 1 ? { images } : {}
    };
  }
};

const J2C = {
  // TODO: this doesn't seem right. SIZ marker doesn't have to be right after the SOC
  validate: (input) => readUInt32BE(input, 0) === 4283432785,
  calculate: (input) => ({
    height: readUInt32BE(input, 12),
    width: readUInt32BE(input, 8)
  })
};

const JP2 = {
  validate(input) {
    const boxType = toUTF8String(input, 4, 8);
    if (boxType !== "jP  ") return false;
    const ftypBox = findBox(input, "ftyp", 0);
    if (!ftypBox) return false;
    const brand = toUTF8String(input, ftypBox.offset + 8, ftypBox.offset + 12);
    return brand === "jp2 ";
  },
  calculate(input) {
    const jp2hBox = findBox(input, "jp2h", 0);
    const ihdrBox = jp2hBox && findBox(input, "ihdr", jp2hBox.offset + 8);
    if (ihdrBox) {
      return {
        height: readUInt32BE(input, ihdrBox.offset + 8),
        width: readUInt32BE(input, ihdrBox.offset + 12)
      };
    }
    throw new TypeError("Unsupported JPEG 2000 format");
  }
};

const EXIF_MARKER = "45786966";
const APP1_DATA_SIZE_BYTES = 2;
const EXIF_HEADER_BYTES = 6;
const TIFF_BYTE_ALIGN_BYTES = 2;
const BIG_ENDIAN_BYTE_ALIGN = "4d4d";
const LITTLE_ENDIAN_BYTE_ALIGN = "4949";
const IDF_ENTRY_BYTES = 12;
const NUM_DIRECTORY_ENTRIES_BYTES = 2;
function isEXIF(input) {
  return toHexString(input, 2, 6) === EXIF_MARKER;
}
function extractSize(input, index) {
  return {
    height: readUInt16BE(input, index),
    width: readUInt16BE(input, index + 2)
  };
}
function extractOrientation(exifBlock, isBigEndian) {
  const idfOffset = 8;
  const offset = EXIF_HEADER_BYTES + idfOffset;
  const idfDirectoryEntries = readUInt(exifBlock, 16, offset, isBigEndian);
  for (let directoryEntryNumber = 0; directoryEntryNumber < idfDirectoryEntries; directoryEntryNumber++) {
    const start = offset + NUM_DIRECTORY_ENTRIES_BYTES + directoryEntryNumber * IDF_ENTRY_BYTES;
    const end = start + IDF_ENTRY_BYTES;
    if (start > exifBlock.length) {
      return;
    }
    const block = exifBlock.slice(start, end);
    const tagNumber = readUInt(block, 16, 0, isBigEndian);
    if (tagNumber === 274) {
      const dataFormat = readUInt(block, 16, 2, isBigEndian);
      if (dataFormat !== 3) {
        return;
      }
      const numberOfComponents = readUInt(block, 32, 4, isBigEndian);
      if (numberOfComponents !== 1) {
        return;
      }
      return readUInt(block, 16, 8, isBigEndian);
    }
  }
}
function validateExifBlock(input, index) {
  const exifBlock = input.slice(APP1_DATA_SIZE_BYTES, index);
  const byteAlign = toHexString(
    exifBlock,
    EXIF_HEADER_BYTES,
    EXIF_HEADER_BYTES + TIFF_BYTE_ALIGN_BYTES
  );
  const isBigEndian = byteAlign === BIG_ENDIAN_BYTE_ALIGN;
  const isLittleEndian = byteAlign === LITTLE_ENDIAN_BYTE_ALIGN;
  if (isBigEndian || isLittleEndian) {
    return extractOrientation(exifBlock, isBigEndian);
  }
}
function validateInput(input, index) {
  if (index > input.length) {
    throw new TypeError("Corrupt JPG, exceeded buffer limits");
  }
}
const JPG = {
  validate: (input) => toHexString(input, 0, 2) === "ffd8",
  calculate(_input) {
    let input = _input.slice(4);
    let orientation;
    let next;
    while (input.length) {
      const i = readUInt16BE(input, 0);
      validateInput(input, i);
      if (input[i] !== 255) {
        input = input.slice(1);
        continue;
      }
      if (isEXIF(input)) {
        orientation = validateExifBlock(input, i);
      }
      next = input[i + 1];
      if (next === 192 || next === 193 || next === 194) {
        const size = extractSize(input, i + 5);
        if (!orientation) {
          return size;
        }
        return {
          height: size.height,
          orientation,
          width: size.width
        };
      }
      input = input.slice(i + 2);
    }
    throw new TypeError("Invalid JPG, no size found");
  }
};

class BitReader {
  constructor(input, endianness) {
    this.input = input;
    this.endianness = endianness;
  }
  // Skip the first 16 bits (2 bytes) of signature
  byteOffset = 2;
  bitOffset = 0;
  /** Reads a specified number of bits, and move the offset */
  getBits(length = 1) {
    let result = 0;
    let bitsRead = 0;
    while (bitsRead < length) {
      if (this.byteOffset >= this.input.length) {
        throw new Error("Reached end of input");
      }
      const currentByte = this.input[this.byteOffset];
      const bitsLeft = 8 - this.bitOffset;
      const bitsToRead = Math.min(length - bitsRead, bitsLeft);
      if (this.endianness === "little-endian") {
        const mask = (1 << bitsToRead) - 1;
        const bits = currentByte >> this.bitOffset & mask;
        result |= bits << bitsRead;
      } else {
        const mask = (1 << bitsToRead) - 1 << 8 - this.bitOffset - bitsToRead;
        const bits = (currentByte & mask) >> 8 - this.bitOffset - bitsToRead;
        result = result << bitsToRead | bits;
      }
      bitsRead += bitsToRead;
      this.bitOffset += bitsToRead;
      if (this.bitOffset === 8) {
        this.byteOffset++;
        this.bitOffset = 0;
      }
    }
    return result;
  }
}

function calculateImageDimension(reader, isSmallImage) {
  if (isSmallImage) {
    return 8 * (1 + reader.getBits(5));
  }
  const sizeClass = reader.getBits(2);
  const extraBits = [9, 13, 18, 30][sizeClass];
  return 1 + reader.getBits(extraBits);
}
function calculateImageWidth(reader, isSmallImage, widthMode, height) {
  if (isSmallImage && widthMode === 0) {
    return 8 * (1 + reader.getBits(5));
  }
  if (widthMode === 0) {
    return calculateImageDimension(reader, false);
  }
  const aspectRatios = [1, 1.2, 4 / 3, 1.5, 16 / 9, 5 / 4, 2];
  return Math.floor(height * aspectRatios[widthMode - 1]);
}
const JXLStream = {
  validate: (input) => {
    return toHexString(input, 0, 2) === "ff0a";
  },
  calculate(input) {
    const reader = new BitReader(input, "little-endian");
    const isSmallImage = reader.getBits(1) === 1;
    const height = calculateImageDimension(reader, isSmallImage);
    const widthMode = reader.getBits(3);
    const width = calculateImageWidth(reader, isSmallImage, widthMode, height);
    return { width, height };
  }
};

function extractCodestream(input) {
  const jxlcBox = findBox(input, "jxlc", 0);
  if (jxlcBox) {
    return input.slice(jxlcBox.offset + 8, jxlcBox.offset + jxlcBox.size);
  }
  const partialStreams = extractPartialStreams(input);
  if (partialStreams.length > 0) {
    return concatenateCodestreams(partialStreams);
  }
  return void 0;
}
function extractPartialStreams(input) {
  const partialStreams = [];
  let offset = 0;
  while (offset < input.length) {
    const jxlpBox = findBox(input, "jxlp", offset);
    if (!jxlpBox) break;
    partialStreams.push(
      input.slice(jxlpBox.offset + 12, jxlpBox.offset + jxlpBox.size)
    );
    offset = jxlpBox.offset + jxlpBox.size;
  }
  return partialStreams;
}
function concatenateCodestreams(partialCodestreams) {
  const totalLength = partialCodestreams.reduce(
    (acc, curr) => acc + curr.length,
    0
  );
  const codestream = new Uint8Array(totalLength);
  let position = 0;
  for (const partial of partialCodestreams) {
    codestream.set(partial, position);
    position += partial.length;
  }
  return codestream;
}
const JXL = {
  validate: (input) => {
    const boxType = toUTF8String(input, 4, 8);
    if (boxType !== "JXL ") return false;
    const ftypBox = findBox(input, "ftyp", 0);
    if (!ftypBox) return false;
    const brand = toUTF8String(input, ftypBox.offset + 8, ftypBox.offset + 12);
    return brand === "jxl ";
  },
  calculate(input) {
    const codestream = extractCodestream(input);
    if (codestream) return JXLStream.calculate(codestream);
    throw new Error("No codestream found in JXL container");
  }
};

const KTX = {
  validate: (input) => {
    const signature = toUTF8String(input, 1, 7);
    return ["KTX 11", "KTX 20"].includes(signature);
  },
  calculate: (input) => {
    const type = input[5] === 49 ? "ktx" : "ktx2";
    const offset = type === "ktx" ? 36 : 20;
    return {
      height: readUInt32LE(input, offset + 4),
      width: readUInt32LE(input, offset),
      type
    };
  }
};

const pngSignature = "PNG\r\n\n";
const pngImageHeaderChunkName = "IHDR";
const pngFriedChunkName = "CgBI";
const PNG = {
  validate(input) {
    if (pngSignature === toUTF8String(input, 1, 8)) {
      let chunkName = toUTF8String(input, 12, 16);
      if (chunkName === pngFriedChunkName) {
        chunkName = toUTF8String(input, 28, 32);
      }
      if (chunkName !== pngImageHeaderChunkName) {
        throw new TypeError("Invalid PNG");
      }
      return true;
    }
    return false;
  },
  calculate(input) {
    if (toUTF8String(input, 12, 16) === pngFriedChunkName) {
      return {
        height: readUInt32BE(input, 36),
        width: readUInt32BE(input, 32)
      };
    }
    return {
      height: readUInt32BE(input, 20),
      width: readUInt32BE(input, 16)
    };
  }
};

const PNMTypes = {
  P1: "pbm/ascii",
  P2: "pgm/ascii",
  P3: "ppm/ascii",
  P4: "pbm",
  P5: "pgm",
  P6: "ppm",
  P7: "pam",
  PF: "pfm"
};
const handlers = {
  default: (lines) => {
    let dimensions = [];
    while (lines.length > 0) {
      const line = lines.shift();
      if (line[0] === "#") {
        continue;
      }
      dimensions = line.split(" ");
      break;
    }
    if (dimensions.length === 2) {
      return {
        height: Number.parseInt(dimensions[1], 10),
        width: Number.parseInt(dimensions[0], 10)
      };
    }
    throw new TypeError("Invalid PNM");
  },
  pam: (lines) => {
    const size = {};
    while (lines.length > 0) {
      const line = lines.shift();
      if (line.length > 16 || line.charCodeAt(0) > 128) {
        continue;
      }
      const [key, value] = line.split(" ");
      if (key && value) {
        size[key.toLowerCase()] = Number.parseInt(value, 10);
      }
      if (size.height && size.width) {
        break;
      }
    }
    if (size.height && size.width) {
      return {
        height: size.height,
        width: size.width
      };
    }
    throw new TypeError("Invalid PAM");
  }
};
const PNM = {
  validate: (input) => toUTF8String(input, 0, 2) in PNMTypes,
  calculate(input) {
    const signature = toUTF8String(input, 0, 2);
    const type = PNMTypes[signature];
    const lines = toUTF8String(input, 3).split(/[\r\n]+/);
    const handler = handlers[type] || handlers.default;
    return handler(lines);
  }
};

const PSD = {
  validate: (input) => toUTF8String(input, 0, 4) === "8BPS",
  calculate: (input) => ({
    height: readUInt32BE(input, 14),
    width: readUInt32BE(input, 18)
  })
};

const svgReg = /<svg\s([^>"']|"[^"]*"|'[^']*')*>/;
const extractorRegExps = {
  height: /\sheight=(['"])([^%]+?)\1/,
  root: svgReg,
  viewbox: /\sviewBox=(['"])(.+?)\1/i,
  width: /\swidth=(['"])([^%]+?)\1/
};
const INCH_CM = 2.54;
const units = {
  in: 96,
  cm: 96 / INCH_CM,
  em: 16,
  ex: 8,
  m: 96 / INCH_CM * 100,
  mm: 96 / INCH_CM / 10,
  pc: 96 / 72 / 12,
  pt: 96 / 72,
  px: 1
};
const unitsReg = new RegExp(
  `^([0-9.]+(?:e\\d+)?)(${Object.keys(units).join("|")})?$`
);
function parseLength(len) {
  const m = unitsReg.exec(len);
  if (!m) {
    return void 0;
  }
  return Math.round(Number(m[1]) * (units[m[2]] || 1));
}
function parseViewbox(viewbox) {
  const bounds = viewbox.split(" ");
  return {
    height: parseLength(bounds[3]),
    width: parseLength(bounds[2])
  };
}
function parseAttributes(root) {
  const width = extractorRegExps.width.exec(root);
  const height = extractorRegExps.height.exec(root);
  const viewbox = extractorRegExps.viewbox.exec(root);
  return {
    height: height && parseLength(height[2]),
    viewbox: viewbox && parseViewbox(viewbox[2]),
    width: width && parseLength(width[2])
  };
}
function calculateByDimensions(attrs) {
  return {
    height: attrs.height,
    width: attrs.width
  };
}
function calculateByViewbox(attrs, viewbox) {
  const ratio = viewbox.width / viewbox.height;
  if (attrs.width) {
    return {
      height: Math.floor(attrs.width / ratio),
      width: attrs.width
    };
  }
  if (attrs.height) {
    return {
      height: attrs.height,
      width: Math.floor(attrs.height * ratio)
    };
  }
  return {
    height: viewbox.height,
    width: viewbox.width
  };
}
const SVG = {
  // Scan only the first kilo-byte to speed up the check on larger files
  validate: (input) => svgReg.test(toUTF8String(input, 0, 1e3)),
  calculate(input) {
    const root = extractorRegExps.root.exec(toUTF8String(input));
    if (root) {
      const attrs = parseAttributes(root[0]);
      if (attrs.width && attrs.height) {
        return calculateByDimensions(attrs);
      }
      if (attrs.viewbox) {
        return calculateByViewbox(attrs, attrs.viewbox);
      }
    }
    throw new TypeError("Invalid SVG");
  }
};

const TGA = {
  validate(input) {
    return readUInt16LE(input, 0) === 0 && readUInt16LE(input, 4) === 0;
  },
  calculate(input) {
    return {
      height: readUInt16LE(input, 14),
      width: readUInt16LE(input, 12)
    };
  }
};

const CONSTANTS = {
  TAG: {
    WIDTH: 256,
    HEIGHT: 257,
    COMPRESSION: 259
  },
  TYPE: {
    SHORT: 3,
    LONG: 4,
    LONG8: 16
  },
  ENTRY_SIZE: {
    STANDARD: 12,
    BIG: 20
  },
  COUNT_SIZE: {
    STANDARD: 2,
    BIG: 8
  }
};
function readIFD(input, { isBigEndian, isBigTiff }) {
  const ifdOffset = isBigTiff ? Number(readUInt64(input, 8, isBigEndian)) : readUInt(input, 32, 4, isBigEndian);
  const entryCountSize = isBigTiff ? CONSTANTS.COUNT_SIZE.BIG : CONSTANTS.COUNT_SIZE.STANDARD;
  return input.slice(ifdOffset + entryCountSize);
}
function readTagValue(input, type, offset, isBigEndian) {
  switch (type) {
    case CONSTANTS.TYPE.SHORT:
      return readUInt(input, 16, offset, isBigEndian);
    case CONSTANTS.TYPE.LONG:
      return readUInt(input, 32, offset, isBigEndian);
    case CONSTANTS.TYPE.LONG8: {
      const value = Number(readUInt64(input, offset, isBigEndian));
      if (value > Number.MAX_SAFE_INTEGER) {
        throw new TypeError("Value too large");
      }
      return value;
    }
    default:
      return 0;
  }
}
function nextTag(input, isBigTiff) {
  const entrySize = isBigTiff ? CONSTANTS.ENTRY_SIZE.BIG : CONSTANTS.ENTRY_SIZE.STANDARD;
  if (input.length > entrySize) {
    return input.slice(entrySize);
  }
}
function extractTags(input, { isBigEndian, isBigTiff }) {
  const tags = {};
  let temp = input;
  while (temp?.length) {
    const code = readUInt(temp, 16, 0, isBigEndian);
    const type = readUInt(temp, 16, 2, isBigEndian);
    const length = isBigTiff ? Number(readUInt64(temp, 4, isBigEndian)) : readUInt(temp, 32, 4, isBigEndian);
    if (code === 0) break;
    if (length === 1 && (type === CONSTANTS.TYPE.SHORT || type === CONSTANTS.TYPE.LONG || isBigTiff && type === CONSTANTS.TYPE.LONG8)) {
      const valueOffset = isBigTiff ? 12 : 8;
      tags[code] = readTagValue(temp, type, valueOffset, isBigEndian);
    }
    temp = nextTag(temp, isBigTiff);
  }
  return tags;
}
function determineFormat(input) {
  const signature = toUTF8String(input, 0, 2);
  const version = readUInt(input, 16, 2, signature === "MM");
  return {
    isBigEndian: signature === "MM",
    isBigTiff: version === 43
  };
}
function validateBigTIFFHeader(input, isBigEndian) {
  const byteSize = readUInt(input, 16, 4, isBigEndian);
  const reserved = readUInt(input, 16, 6, isBigEndian);
  if (byteSize !== 8 || reserved !== 0) {
    throw new TypeError("Invalid BigTIFF header");
  }
}
const signatures = /* @__PURE__ */ new Set([
  "49492a00",
  // Little Endian
  "4d4d002a",
  // Big Endian
  "49492b00",
  // BigTIFF Little Endian
  "4d4d002b"
  // BigTIFF Big Endian
]);
const TIFF = {
  validate: (input) => {
    const signature = toHexString(input, 0, 4);
    return signatures.has(signature);
  },
  calculate(input) {
    const format = determineFormat(input);
    if (format.isBigTiff) {
      validateBigTIFFHeader(input, format.isBigEndian);
    }
    const ifdBuffer = readIFD(input, format);
    const tags = extractTags(ifdBuffer, format);
    const info = {
      height: tags[CONSTANTS.TAG.HEIGHT],
      width: tags[CONSTANTS.TAG.WIDTH],
      type: format.isBigTiff ? "bigtiff" : "tiff"
    };
    if (tags[CONSTANTS.TAG.COMPRESSION]) {
      info.compression = tags[CONSTANTS.TAG.COMPRESSION];
    }
    if (!info.width || !info.height) {
      throw new TypeError("Invalid Tiff. Missing tags");
    }
    return info;
  }
};

function calculateExtended(input) {
  return {
    height: 1 + readUInt24LE(input, 7),
    width: 1 + readUInt24LE(input, 4)
  };
}
function calculateLossless(input) {
  return {
    height: 1 + ((input[4] & 15) << 10 | input[3] << 2 | (input[2] & 192) >> 6),
    width: 1 + ((input[2] & 63) << 8 | input[1])
  };
}
function calculateLossy(input) {
  return {
    height: readInt16LE(input, 8) & 16383,
    width: readInt16LE(input, 6) & 16383
  };
}
const WEBP = {
  validate(input) {
    const riffHeader = "RIFF" === toUTF8String(input, 0, 4);
    const webpHeader = "WEBP" === toUTF8String(input, 8, 12);
    const vp8Header = "VP8" === toUTF8String(input, 12, 15);
    return riffHeader && webpHeader && vp8Header;
  },
  calculate(_input) {
    const chunkHeader = toUTF8String(_input, 12, 16);
    const input = _input.slice(20, 30);
    if (chunkHeader === "VP8X") {
      const extendedHeader = input[0];
      const validStart = (extendedHeader & 192) === 0;
      const validEnd = (extendedHeader & 1) === 0;
      if (validStart && validEnd) {
        return calculateExtended(input);
      }
      throw new TypeError("Invalid WebP");
    }
    if (chunkHeader === "VP8 " && input[0] !== 47) {
      return calculateLossy(input);
    }
    const signature = toHexString(input, 3, 6);
    if (chunkHeader === "VP8L" && signature !== "9d012a") {
      return calculateLossless(input);
    }
    throw new TypeError("Invalid WebP");
  }
};

const typeHandlers = /* @__PURE__ */ new Map([
  ["bmp", BMP],
  ["cur", CUR],
  ["dds", DDS],
  ["gif", GIF],
  ["heif", HEIF],
  ["icns", ICNS],
  ["ico", ICO],
  ["j2c", J2C],
  ["jp2", JP2],
  ["jpg", JPG],
  ["jxl", JXL],
  ["jxl-stream", JXLStream],
  ["ktx", KTX],
  ["png", PNG],
  ["pnm", PNM],
  ["psd", PSD],
  ["svg", SVG],
  ["tga", TGA],
  ["tiff", TIFF],
  ["webp", WEBP]
]);
const types = Array.from(typeHandlers.keys());

const firstBytes = /* @__PURE__ */ new Map([
  [0, "heif"],
  [56, "psd"],
  [66, "bmp"],
  [68, "dds"],
  [71, "gif"],
  [73, "tiff"],
  [77, "tiff"],
  [82, "webp"],
  [105, "icns"],
  [137, "png"],
  [255, "jpg"]
]);
function detector(input) {
  const byte = input[0];
  const type = firstBytes.get(byte);
  if (type && typeHandlers.get(type).validate(input)) {
    return type;
  }
  return types.find((imageType) => typeHandlers.get(imageType).validate(input));
}

function lookup(input) {
  const type = detector(input);
  if (typeof type !== "undefined") {
    const size = typeHandlers.get(type).calculate(input);
    if (size !== void 0) {
      size.type = size.type ?? type;
      return size;
    }
  }
  throw new TypeError("unsupported file type: " + type);
}

async function imageMetadata(data, src) {
  let result;
  try {
    result = lookup(data);
  } catch {
    throw new AstroError({
      ...NoImageMetadata,
      message: NoImageMetadata.message(src)
    });
  }
  if (!result.height || !result.width || !result.type) {
    throw new AstroError({
      ...NoImageMetadata,
      message: NoImageMetadata.message(src)
    });
  }
  const { width, height, type, orientation } = result;
  const isPortrait = (orientation || 0) >= 5;
  return {
    width: isPortrait ? height : width,
    height: isPortrait ? width : height,
    format: type,
    orientation
  };
}

async function inferRemoteSize(url, imageConfig) {
  if (!URL.canParse(url)) {
    throw new AstroError({
      ...FailedToFetchRemoteImageDimensions,
      message: FailedToFetchRemoteImageDimensions.message(url)
    });
  }
  const allowlistConfig = imageConfig ? {
    domains: imageConfig.domains ?? [],
    remotePatterns: imageConfig.remotePatterns ?? []
  } : void 0;
  if (!allowlistConfig) {
    const parsedUrl = new URL(url);
    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      throw new AstroError({
        ...FailedToFetchRemoteImageDimensions,
        message: FailedToFetchRemoteImageDimensions.message(url)
      });
    }
  }
  if (allowlistConfig && !isRemoteAllowed(url, allowlistConfig)) {
    throw new AstroError({
      ...RemoteImageNotAllowed,
      message: RemoteImageNotAllowed.message(url)
    });
  }
  const response = await fetch(url, { redirect: "manual" });
  if (response.status >= 300 && response.status < 400) {
    throw new AstroError({
      ...FailedToFetchRemoteImageDimensions,
      message: FailedToFetchRemoteImageDimensions.message(url)
    });
  }
  if (!response.body || !response.ok) {
    throw new AstroError({
      ...FailedToFetchRemoteImageDimensions,
      message: FailedToFetchRemoteImageDimensions.message(url)
    });
  }
  const reader = response.body.getReader();
  let done, value;
  let accumulatedChunks = new Uint8Array();
  while (!done) {
    const readResult = await reader.read();
    done = readResult.done;
    if (done) break;
    if (readResult.value) {
      value = readResult.value;
      let tmp = new Uint8Array(accumulatedChunks.length + value.length);
      tmp.set(accumulatedChunks, 0);
      tmp.set(value, accumulatedChunks.length);
      accumulatedChunks = tmp;
      try {
        const dimensions = await imageMetadata(accumulatedChunks, url);
        if (dimensions) {
          await reader.cancel();
          return dimensions;
        }
      } catch {
      }
    }
  }
  throw new AstroError({
    ...NoImageMetadata,
    message: NoImageMetadata.message(url)
  });
}

const PLACEHOLDER_BASE = "astro://placeholder";
function createPlaceholderURL(pathOrUrl) {
  return new URL(pathOrUrl, PLACEHOLDER_BASE);
}
function stringifyPlaceholderURL(url) {
  return url.href.replace(PLACEHOLDER_BASE, "");
}

async function getConfiguredImageService() {
  if (!globalThis?.astroAsset?.imageService) {
    const { default: service } = await import(
      // @ts-expect-error
      './sharp.CjTsKxsa.js'
    ).catch((e) => {
      const error = new AstroError(InvalidImageService);
      error.cause = e;
      throw error;
    });
    if (!globalThis.astroAsset) globalThis.astroAsset = {};
    globalThis.astroAsset.imageService = service;
    return service;
  }
  return globalThis.astroAsset.imageService;
}
async function getImage$1(options, imageConfig) {
  if (!options || typeof options !== "object") {
    throw new AstroError({
      ...ExpectedImageOptions,
      message: ExpectedImageOptions.message(JSON.stringify(options))
    });
  }
  if (typeof options.src === "undefined") {
    throw new AstroError({
      ...ExpectedImage,
      message: ExpectedImage.message(
        options.src,
        "undefined",
        JSON.stringify(options)
      )
    });
  }
  if (isImageMetadata(options)) {
    throw new AstroError(ExpectedNotESMImage);
  }
  const service = await getConfiguredImageService();
  const resolvedOptions = {
    ...options,
    src: await resolveSrc(options.src)
  };
  let originalWidth;
  let originalHeight;
  if (options.inferSize) {
    delete resolvedOptions.inferSize;
    if (isRemoteImage(resolvedOptions.src) && isRemotePath(resolvedOptions.src)) {
      if (!isRemoteAllowed(resolvedOptions.src, imageConfig)) {
        throw new AstroError({
          ...RemoteImageNotAllowed,
          message: RemoteImageNotAllowed.message(resolvedOptions.src)
        });
      }
      const result = await inferRemoteSize(resolvedOptions.src, imageConfig);
      resolvedOptions.width ??= result.width;
      resolvedOptions.height ??= result.height;
      originalWidth = result.width;
      originalHeight = result.height;
    }
  }
  const originalFilePath = isESMImportedImage(resolvedOptions.src) ? resolvedOptions.src.fsPath : void 0;
  const clonedSrc = isESMImportedImage(resolvedOptions.src) ? (
    // @ts-expect-error - clone is a private, hidden prop
    resolvedOptions.src.clone ?? resolvedOptions.src
  ) : resolvedOptions.src;
  if (isESMImportedImage(clonedSrc)) {
    originalWidth = clonedSrc.width;
    originalHeight = clonedSrc.height;
  }
  if (originalWidth && originalHeight) {
    const aspectRatio = originalWidth / originalHeight;
    if (resolvedOptions.height && !resolvedOptions.width) {
      resolvedOptions.width = Math.round(resolvedOptions.height * aspectRatio);
    } else if (resolvedOptions.width && !resolvedOptions.height) {
      resolvedOptions.height = Math.round(resolvedOptions.width / aspectRatio);
    } else if (!resolvedOptions.width && !resolvedOptions.height) {
      resolvedOptions.width = originalWidth;
      resolvedOptions.height = originalHeight;
    }
  }
  resolvedOptions.src = clonedSrc;
  const layout = options.layout ?? imageConfig.layout ?? "none";
  if (resolvedOptions.priority) {
    resolvedOptions.loading ??= "eager";
    resolvedOptions.decoding ??= "sync";
    resolvedOptions.fetchpriority ??= "high";
    delete resolvedOptions.priority;
  } else {
    resolvedOptions.loading ??= "lazy";
    resolvedOptions.decoding ??= "async";
    resolvedOptions.fetchpriority ??= "auto";
  }
  if (layout !== "none") {
    resolvedOptions.widths ||= getWidths({
      width: resolvedOptions.width,
      layout,
      originalWidth,
      breakpoints: imageConfig.breakpoints?.length ? imageConfig.breakpoints : isLocalService(service) ? LIMITED_RESOLUTIONS : DEFAULT_RESOLUTIONS
    });
    resolvedOptions.sizes ||= getSizesAttribute({ width: resolvedOptions.width, layout });
    delete resolvedOptions.densities;
    resolvedOptions.style = addCSSVarsToStyle(
      {
        fit: cssFitValues.includes(resolvedOptions.fit ?? "") && resolvedOptions.fit,
        pos: resolvedOptions.position
      },
      resolvedOptions.style
    );
    resolvedOptions["data-astro-image"] = layout;
  }
  const validatedOptions = service.validateOptions ? await service.validateOptions(resolvedOptions, imageConfig) : resolvedOptions;
  const srcSetTransforms = service.getSrcSet ? await service.getSrcSet(validatedOptions, imageConfig) : [];
  let imageURL = await service.getURL(validatedOptions, imageConfig);
  const matchesValidatedTransform = (transform) => transform.width === validatedOptions.width && transform.height === validatedOptions.height && transform.format === validatedOptions.format;
  let srcSets = await Promise.all(
    srcSetTransforms.map(async (srcSet) => {
      return {
        transform: srcSet.transform,
        url: matchesValidatedTransform(srcSet.transform) ? imageURL : await service.getURL(srcSet.transform, imageConfig),
        descriptor: srcSet.descriptor,
        attributes: srcSet.attributes
      };
    })
  );
  if (isLocalService(service) && globalThis.astroAsset.addStaticImage && !(isRemoteImage(validatedOptions.src) && imageURL === validatedOptions.src)) {
    const propsToHash = service.propertiesToHash ?? DEFAULT_HASH_PROPS;
    imageURL = globalThis.astroAsset.addStaticImage(
      validatedOptions,
      propsToHash,
      originalFilePath
    );
    srcSets = srcSetTransforms.map((srcSet) => {
      return {
        transform: srcSet.transform,
        url: matchesValidatedTransform(srcSet.transform) ? imageURL : globalThis.astroAsset.addStaticImage(srcSet.transform, propsToHash, originalFilePath),
        descriptor: srcSet.descriptor,
        attributes: srcSet.attributes
      };
    });
  } else if (imageConfig.assetQueryParams) {
    const imageURLObj = createPlaceholderURL(imageURL);
    imageConfig.assetQueryParams.forEach((value, key) => {
      imageURLObj.searchParams.set(key, value);
    });
    imageURL = stringifyPlaceholderURL(imageURLObj);
    srcSets = srcSets.map((srcSet) => {
      const urlObj = createPlaceholderURL(srcSet.url);
      imageConfig.assetQueryParams.forEach((value, key) => {
        urlObj.searchParams.set(key, value);
      });
      return {
        ...srcSet,
        url: stringifyPlaceholderURL(urlObj)
      };
    });
  }
  return {
    rawOptions: resolvedOptions,
    options: validatedOptions,
    src: imageURL,
    srcSet: {
      values: srcSets,
      attribute: srcSets.map((srcSet) => `${srcSet.url} ${srcSet.descriptor}`).join(", ")
    },
    attributes: service.getHTMLAttributes !== void 0 ? await service.getHTMLAttributes(validatedOptions, imageConfig) : {}
  };
}

const $$Astro$8 = createAstro("https://p3dr-dev.github.io");
const $$Image = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$8, $$props, $$slots);
  Astro2.self = $$Image;
  const props = Astro2.props;
  if (props.alt === void 0 || props.alt === null) {
    throw new AstroError(ImageMissingAlt);
  }
  if (typeof props.width === "string") {
    props.width = parseInt(props.width);
  }
  if (typeof props.height === "string") {
    props.height = parseInt(props.height);
  }
  const layout = props.layout ?? imageConfig.layout ?? "none";
  if (layout !== "none") {
    props.layout ??= imageConfig.layout;
    props.fit ??= imageConfig.objectFit ?? "cover";
    props.position ??= imageConfig.objectPosition ?? "center";
  }
  const image = await getImage(props);
  const additionalAttributes = {};
  if (image.srcSet.values.length > 0) {
    additionalAttributes.srcset = image.srcSet.attribute;
  }
  const { class: className, ...attributes } = { ...additionalAttributes, ...image.attributes };
  return renderTemplate`${maybeRenderHead()}<img${addAttribute(image.src, "src")}${spreadAttributes(attributes)}${addAttribute(className, "class")}>`;
}, "/home/runner/work/webutilio/webutilio/node_modules/astro/components/Image.astro", void 0);

const $$Astro$7 = createAstro("https://p3dr-dev.github.io");
const $$Picture = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$7, $$props, $$slots);
  Astro2.self = $$Picture;
  const defaultFormats = ["webp"];
  const defaultFallbackFormat = "png";
  const specialFormatsFallback = ["gif", "svg", "jpg", "jpeg"];
  const { formats = defaultFormats, pictureAttributes = {}, fallbackFormat, ...props } = Astro2.props;
  if (props.alt === void 0 || props.alt === null) {
    throw new AstroError(ImageMissingAlt);
  }
  const scopedStyleClass = props.class?.match(/\bastro-\w{8}\b/)?.[0];
  if (scopedStyleClass) {
    if (pictureAttributes.class) {
      pictureAttributes.class = `${pictureAttributes.class} ${scopedStyleClass}`;
    } else {
      pictureAttributes.class = scopedStyleClass;
    }
  }
  const layout = props.layout ?? imageConfig.layout ?? "none";
  const useResponsive = layout !== "none";
  if (useResponsive) {
    props.layout ??= imageConfig.layout;
    props.fit ??= imageConfig.objectFit ?? "cover";
    props.position ??= imageConfig.objectPosition ?? "center";
  }
  for (const key in props) {
    if (key.startsWith("data-astro-cid")) {
      pictureAttributes[key] = props[key];
    }
  }
  const originalSrc = await resolveSrc(props.src);
  const optimizedImages = await Promise.all(
    formats.map(
      async (format) => await getImage({
        ...props,
        src: originalSrc,
        format,
        widths: props.widths,
        densities: props.densities
      })
    )
  );
  let resultFallbackFormat = fallbackFormat ?? defaultFallbackFormat;
  if (!fallbackFormat && isESMImportedImage(originalSrc) && specialFormatsFallback.includes(originalSrc.format)) {
    resultFallbackFormat = originalSrc.format;
  }
  const fallbackImage = await getImage({
    ...props,
    format: resultFallbackFormat,
    widths: props.widths,
    densities: props.densities
  });
  const imgAdditionalAttributes = {};
  const sourceAdditionalAttributes = {};
  if (props.sizes) {
    sourceAdditionalAttributes.sizes = props.sizes;
  }
  if (fallbackImage.srcSet.values.length > 0) {
    imgAdditionalAttributes.srcset = fallbackImage.srcSet.attribute;
  }
  const { class: className, ...attributes } = {
    ...imgAdditionalAttributes,
    ...fallbackImage.attributes
  };
  return renderTemplate`${maybeRenderHead()}<picture${spreadAttributes(pictureAttributes)}> ${Object.entries(optimizedImages).map(([_, image]) => {
    const srcsetAttribute = props.densities || !props.densities && !props.widths && !useResponsive ? `${image.src}${image.srcSet.values.length > 0 ? ", " + image.srcSet.attribute : ""}` : image.srcSet.attribute;
    return renderTemplate`<source${addAttribute(srcsetAttribute, "srcset")}${addAttribute(mime.lookup(image.options.format ?? image.src) ?? `image/${image.options.format}`, "type")}${spreadAttributes(sourceAdditionalAttributes)}>`;
  })}  <img${addAttribute(fallbackImage.src, "src")}${spreadAttributes(attributes)}${addAttribute(className, "class")}> </picture>`;
}, "/home/runner/work/webutilio/webutilio/node_modules/astro/components/Picture.astro", void 0);

const mod = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null
}, Symbol.toStringTag, { value: 'Module' }));

function filterPreloads(data, preload) {
  if (!preload) {
    return null;
  }
  if (preload === true) {
    return data;
  }
  return data.filter(
    ({ weight, style, subset }) => preload.some((p) => {
      if (p.weight !== void 0 && weight !== void 0 && !checkWeight(p.weight.toString(), weight)) {
        return false;
      }
      if (p.style !== void 0 && p.style !== style) {
        return false;
      }
      if (p.subset !== void 0 && p.subset !== subset) {
        return false;
      }
      return true;
    })
  );
}
function checkWeight(input, target) {
  const trimmedInput = input.trim();
  if (trimmedInput.includes(" ")) {
    return trimmedInput === target;
  }
  if (target.includes(" ")) {
    const [a, b] = target.split(" ");
    const parsedInput = Number.parseInt(input);
    return parsedInput >= Number.parseInt(a) && parsedInput <= Number.parseInt(b);
  }
  return input === target;
}

const $$Astro$6 = createAstro("https://p3dr-dev.github.io");
const $$Font = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$6, $$props, $$slots);
  Astro2.self = $$Font;
  const { componentDataByCssVariable } = mod;
  if (!componentDataByCssVariable) {
    throw new AstroError(ExperimentalFontsNotEnabled);
  }
  const { cssVariable, preload = false } = Astro2.props;
  const data = componentDataByCssVariable.get(cssVariable);
  if (!data) {
    throw new AstroError({
      ...FontFamilyNotFound,
      message: FontFamilyNotFound.message(cssVariable)
    });
  }
  const filteredPreloadData = filterPreloads(data.preloads, preload);
  return renderTemplate`<style>${unescapeHTML(data.css)}</style>${filteredPreloadData?.map(({ url, type }) => renderTemplate`<link rel="preload"${addAttribute(url, "href")} as="font"${addAttribute(`font/${type}`, "type")} crossorigin>`)}`;
}, "/home/runner/work/webutilio/webutilio/node_modules/astro/components/Font.astro", void 0);

const assetQueryParams = undefined;
							const imageConfig = {"endpoint":{"route":"/_image"},"service":{"entrypoint":"astro/assets/services/sharp","config":{}},"domains":[],"remotePatterns":[],"responsiveStyles":false};
							Object.defineProperty(imageConfig, 'assetQueryParams', {
								value: assetQueryParams,
								enumerable: false,
								configurable: true,
							});
							const getImage = async (options) => await getImage$1(options, imageConfig);

const _astro_assets = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  Image: $$Image,
  getConfiguredImageService,
  getImage,
  imageConfig,
  isLocalService
}, Symbol.toStringTag, { value: 'Module' }));

const logoBlack = new Proxy({"src":"/webutilio/_astro/slit_preto.CcCoTq36.png","width":1024,"height":1024,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/home/runner/work/webutilio/webutilio/src/assets/slit_preto.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/home/runner/work/webutilio/webutilio/src/assets/slit_preto.png");
							return target[name];
						}
					});

const logoWhite = new Proxy({"src":"/webutilio/_astro/slit_branco.BpuWkk9G.png","width":1024,"height":1024,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/home/runner/work/webutilio/webutilio/src/assets/slit_branco.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/home/runner/work/webutilio/webutilio/src/assets/slit_branco.png");
							return target[name];
						}
					});

var __freeze$3 = Object.freeze;
var __defProp$3 = Object.defineProperty;
var __template$3 = (cooked, raw) => __freeze$3(__defProp$3(cooked, "raw", { value: __freeze$3(cooked.slice()) }));
var _a$3;
const $$Astro$5 = createAstro("https://p3dr-dev.github.io");
const $$Header = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$5, $$props, $$slots);
  Astro2.self = $$Header;
  const { lang } = Astro2.props;
  const t = useTranslations(lang);
  return renderTemplate(_a$3 || (_a$3 = __template$3(["", '<header class="bg-white shadow-md dark:bg-gray-800 dark:border-b dark:border-gray-700 relative"> <div class="container mx-auto px-6 py-3 flex justify-between items-center"> <a', ' class="flex items-center space-x-1 text-2xl font-bold text-gray-800 dark:text-gray-100"> ', " ", ' <span>SLIT<span class="text-purple-500">.IO</span></span> </a> <!-- Desktop Nav --> <nav class="hidden md:flex items-center space-x-4 text-sm font-medium text-gray-600 dark:text-gray-300"> <a', ' class="hover:text-purple-500">', "</a> <a", ' class="hover:text-purple-500">', "</a> <a", ' class="hover:text-purple-500">', "</a> <a", ' class="hover:text-purple-500">', "</a> <a", ' class="hover:text-purple-500">', "</a> ", " ", ' </nav> <!-- Mobile Nav Button --> <div class="md:hidden flex items-center space-x-2"> ', ' <button type="button" id="mobile-menu-button" class="text-gray-800 dark:text-gray-200 focus:outline-none"', '> <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path> </svg> </button> </div> </div> <!-- Mobile Nav --> <div id="mobile-menu" class="hidden md:hidden bg-white dark:bg-gray-800 border-t dark:border-gray-700"> <nav class="flex flex-col items-center space-y-4 py-4 text-base font-medium text-gray-600 dark:text-gray-300"> <a', ' class="hover:text-purple-500">', "</a> <a", ' class="hover:text-purple-500">', "</a> <a", ' class="hover:text-purple-500">', "</a> <a", ' class="hover:text-purple-500">', "</a> <a", ' class="hover:text-purple-500">', "</a> ", " </nav> </div> </header> <script>\n  document.addEventListener('DOMContentLoaded', () => {\n    const mobileMenuButton = document.getElementById('mobile-menu-button');\n    const mobileMenu = document.getElementById('mobile-menu');\n\n    mobileMenuButton?.addEventListener('click', () => {\n      mobileMenu.classList.toggle('hidden');\n    });\n  });\n<\/script>"])), maybeRenderHead(), addAttribute(withBase(`/${lang}/`), "href"), renderComponent($$result, "Image", $$Image, { "src": logoBlack, "alt": "SLIT.IO Logo", "class": "h-8 w-auto dark:hidden", "width": 32, "height": 32, "loading": "eager" }), renderComponent($$result, "Image", $$Image, { "src": logoWhite, "alt": "SLIT.IO Logo", "class": "h-8 w-auto hidden dark:block", "width": 32, "height": 32, "loading": "eager" }), addAttribute(withBase(`/${lang}/blog`), "href"), t("nav.blog") || "Blog", addAttribute(withBase(`/${lang}/${pageSlugs.feedback[lang]}`), "href"), t("nav.feedback"), addAttribute(withBase(`/${lang}/${pageSlugs.support[lang]}`), "href"), t("nav.support"), addAttribute(withBase(`/${lang}/${pageSlugs.about[lang]}`), "href"), t("nav.about"), addAttribute(withBase(`/${lang}/${pageSlugs.privacy[lang]}`), "href"), t("nav.privacy"), renderComponent($$result, "ThemeToggle", $$ThemeToggle, { "lang": lang }), renderComponent($$result, "LanguageSwitcher", $$LanguageSwitcher, { "lang": lang }), renderComponent($$result, "ThemeToggle", $$ThemeToggle, { "lang": lang }), addAttribute(t("nav.openMenu"), "aria-label"), addAttribute(withBase(`/${lang}/blog`), "href"), t("nav.blog") || "Blog", addAttribute(withBase(`/${lang}/${pageSlugs.feedback[lang]}`), "href"), t("nav.feedback"), addAttribute(withBase(`/${lang}/${pageSlugs.support[lang]}`), "href"), t("nav.support"), addAttribute(withBase(`/${lang}/${pageSlugs.about[lang]}`), "href"), t("nav.about"), addAttribute(withBase(`/${lang}/${pageSlugs.privacy[lang]}`), "href"), t("nav.privacy"), renderComponent($$result, "LanguageSwitcher", $$LanguageSwitcher, { "lang": lang }));
}, "/home/runner/work/webutilio/webutilio/src/components/Header.astro", void 0);

const $$Astro$4 = createAstro("https://p3dr-dev.github.io");
const $$Footer = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$4, $$props, $$slots);
  Astro2.self = $$Footer;
  const { lang = "pt" } = Astro2.props;
  const t = useTranslations(lang);
  const year = (/* @__PURE__ */ new Date()).getFullYear();
  const navLinks = [
    { label: t("footer.tools"), href: withBase(`/${lang}/${toolBasePath[lang]}/`) },
    { label: t("footer.feedback"), href: withBase(`/${lang}/${pageSlugs.feedback[lang]}`) },
    { label: t("footer.about"), href: withBase(`/${lang}/${pageSlugs.about[lang]}`) },
    { label: t("footer.privacy"), href: withBase(`/${lang}/${pageSlugs.privacy[lang]}`) }
  ];
  const supportUrl = withBase(`/${lang}/${pageSlugs.support[lang]}`);
  return renderTemplate`${maybeRenderHead()}<footer class="bg-gray-100 mt-12 dark:bg-gray-800 dark:border-t dark:border-gray-700"> <div class="container mx-auto px-6 py-12"> <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">  <div> <h3 class="font-bold text-gray-800 dark:text-white mb-4">${t("footer.navigation")}</h3> <ul class="space-y-2"> ${navLinks.map((link) => renderTemplate`<li> <a${addAttribute(link.href, "href")} class="text-sm text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"> ${link.label} </a> </li>`)} </ul> </div>  <div> <h3 class="font-bold text-gray-800 dark:text-white mb-4">${t("footer.community")}</h3> <ul class="space-y-2"> <li> <a href="https://github.com/p3dr-dev/webutilio" target="_blank" rel="noopener noreferrer" class="text-sm text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors flex items-center gap-2"> <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"></path></svg>
GitHub
</a> </li> <li> <a href="https://ko-fi.com/pedrosimoes" target="_blank" rel="noopener noreferrer" class="text-sm text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors flex items-center gap-2">
☕ Ko-fi
</a> </li> </ul> </div>  <div> <h3 class="font-bold text-gray-800 dark:text-white mb-4">${t("footer.supportTitle")}</h3> <p class="text-sm text-gray-600 dark:text-gray-400 mb-4">${t("footer.supportText")}</p> <a${addAttribute(supportUrl, "href")} class="inline-block bg-purple-600 text-white text-sm font-bold py-2 px-5 rounded-lg hover:bg-purple-700 transition-colors"> ${t("nav.support")} </a> </div> </div>  <div class="mb-8 grid grid-cols-1 md:grid-cols-2 gap-4"> <div class="rounded-xl bg-purple-50 dark:bg-gray-900 border border-purple-100 dark:border-gray-700 p-5 flex flex-col justify-between gap-4"> <div> <p class="font-bold text-gray-800 dark:text-white text-sm">Template SLIT.IO</p> <p class="text-xs text-gray-600 dark:text-gray-400">Este site completo: Astro + React + PWA, 24 ferramentas, 6 idiomas. Use como base para o seu projeto.</p> </div> <a href="https://pay.hotmart.com/F108983402Q" target="_blank" rel="noopener noreferrer" class="self-start shrink-0 bg-purple-600 text-white text-sm font-bold py-2 px-5 rounded-lg hover:bg-purple-700 transition-colors">Comprar - R$ 67</a> </div> <div class="rounded-xl bg-purple-50 dark:bg-gray-900 border border-purple-100 dark:border-gray-700 p-5 flex flex-col justify-between gap-4"> <div> <p class="font-bold text-gray-800 dark:text-white text-sm">Painel Financeiro Pessoal</p> <p class="text-xs text-gray-600 dark:text-gray-400">Controle seus gastos em 1 minuto por dia - offline, sem cadastro, seus dados ficam com você.</p> </div> <a href="https://pay.hotmart.com/V108981642F" target="_blank" rel="noopener noreferrer" class="self-start shrink-0 bg-purple-600 text-white text-sm font-bold py-2 px-5 rounded-lg hover:bg-purple-700 transition-colors">Conhecer - R$ 27,90</a> </div> </div>  <div class="mb-8 rounded-xl bg-purple-50 dark:bg-gray-900 border border-purple-100 dark:border-gray-700 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"> <div> <p class="font-bold text-gray-800 dark:text-white text-sm">SLIT.IO - Template do portal</p> <p class="text-xs text-gray-600 dark:text-gray-400">Gostou destas ferramentas? Tenha um portal igual a este, com a sua marca: 12 ferramentas, 6 idiomas e PWA.</p> </div> <a href="https://p3dr-dev.github.io/slitio/" target="_blank" rel="noopener noreferrer" class="shrink-0 bg-purple-600 text-white text-sm font-bold py-2 px-5 rounded-lg hover:bg-purple-700 transition-colors">Ver template - R$ 67</a> </div>  <div class="border-t border-gray-200 dark:border-gray-700 pt-6 text-center"> <p class="text-sm text-gray-500 dark:text-gray-400">&copy; ${year} SLIT.IO. ${t("footer.rights")}</p> </div> </div> </footer>`;
}, "/home/runner/work/webutilio/webutilio/src/components/Footer.astro", void 0);

const DONATION_LINKS = {
  pixKey: "fe17002f-fd15-4a76-be58-b1bf811f799f",
  paypal: "https://www.paypal.com/donate/?business=VTA8G22Q4EM3N&no_recurring=0&currency_code=BRL",
  stripe: "https://buy.stripe.com/dRm5kE9b8fUtdfifev04800",
  kofi: "https://ko-fi.com/pedrosimoes",
  crypto: {
    btc: "15orMP86UUUNZQhGYbb3r6a4aZ2txHfFCw",
    eth: "0x47ab3586092d05416cea695b642effa836a51c25",
    usdt: "TYV5RfNujifsVoLYtuBtqFQUgB6JcaBHzJ"
    // TRC20 usually starts with T
  }
};

var __freeze$2 = Object.freeze;
var __defProp$2 = Object.defineProperty;
var __template$2 = (cooked, raw) => __freeze$2(__defProp$2(cooked, "raw", { value: __freeze$2(cooked.slice()) }));
var _a$2;
const $$Astro$3 = createAstro("https://p3dr-dev.github.io");
const $$SupportFab = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$3, $$props, $$slots);
  Astro2.self = $$SupportFab;
  const { lang = "pt" } = Astro2.props;
  const t = useTranslations(lang);
  const supportPageUrl = withBase(`/${lang}/${pageSlugs.support[lang]}`);
  return renderTemplate(_a$2 || (_a$2 = __template$2(["", '<div id="support-fab-container" class="fixed bottom-6 right-6 z-50">  <div id="support-fab-popover" class="hidden absolute bottom-20 right-0 w-72 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 p-5 transition-all duration-200" role="dialog"', '> <button id="support-fab-close" type="button" class="absolute top-3 right-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"', '> <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path> </svg> </button> <div class="text-center mb-4"> <div class="inline-flex items-center justify-center w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-full mb-2"> <svg class="w-5 h-5 text-purple-600 dark:text-purple-400" fill="currentColor" viewBox="0 0 20 20"> <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd"></path> </svg> </div> <h3 class="font-bold text-gray-800 dark:text-white text-sm">', '</h3> <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">', '</p> </div> <div class="space-y-2">  <a', ' target="_blank" rel="noopener noreferrer" class="flex items-center gap-3 p-2.5 rounded-lg bg-[#FF5E5B]/5 hover:bg-[#FF5E5B]/10 border border-transparent hover:border-[#FF5E5B]/30 transition-all group"> <span class="w-8 h-8 flex items-center justify-center rounded-full bg-white text-[#FF5E5B] font-bold text-sm shadow-sm">\u2615</span> <span class="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-[#FF5E5B] transition-colors">', '</span> </a>  <button type="button" id="support-fab-pix"', ' class="flex items-center gap-3 p-2.5 rounded-lg bg-green-50 dark:bg-green-900/10 hover:bg-green-100 dark:hover:bg-green-900/20 border border-transparent hover:border-green-300 dark:hover:border-green-700 transition-all group w-full text-left"> <span class="w-8 h-8 flex items-center justify-center rounded-full bg-green-500 text-white font-bold text-sm shadow-sm">R$</span> <span class="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">', "</span> </button>  <a", ' target="_blank" rel="noopener noreferrer" class="flex items-center gap-3 p-2.5 rounded-lg bg-[#0070BA]/5 hover:bg-[#0070BA]/10 border border-transparent hover:border-[#0070BA]/30 transition-all group"> <span class="w-8 h-8 flex items-center justify-center rounded-full bg-white text-[#0070BA] font-bold text-sm shadow-sm">P</span> <span class="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-[#0070BA] transition-colors">', '</span> </a> </div>  <div class="mt-4 pt-3 border-t border-gray-100 dark:border-gray-700 text-center"> <a', ' class="text-sm font-medium text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors"> ', ' \u2192\n</a> </div> </div>  <button type="button" id="support-fab-btn" class="bg-purple-600 text-white rounded-full w-14 h-14 shadow-lg hover:bg-purple-700 transition-all hover:scale-110 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"', '> <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"> <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd"></path> </svg> </button> </div> <script>(function(){', "\n  document.addEventListener('DOMContentLoaded', () => {\n    const btn = document.getElementById('support-fab-btn');\n    const popover = document.getElementById('support-fab-popover');\n    const closeBtn = document.getElementById('support-fab-close');\n    const pixBtn = document.getElementById('support-fab-pix');\n\n    if (!btn || !popover) return;\n\n    btn.addEventListener('click', (e) => {\n      e.stopPropagation();\n      popover.classList.toggle('hidden');\n    });\n\n    closeBtn?.addEventListener('click', (e) => {\n      e.stopPropagation();\n      popover.classList.add('hidden');\n    });\n\n    document.addEventListener('click', (e) => {\n      if (!popover.contains(e.target) && e.target !== btn) {\n        popover.classList.add('hidden');\n      }\n    });\n\n    pixBtn?.addEventListener('click', async () => {\n      try {\n        await navigator.clipboard.writeText(pixKey);\n        const span = pixBtn.querySelector('span:last-child');\n        if (span) {\n          const original = span.textContent;\n          span.textContent = copiedText;\n          span.classList.add('text-green-600');\n          setTimeout(() => {\n            span.textContent = original;\n            span.classList.remove('text-green-600');\n          }, 2000);\n        }\n      } catch {\n        // clipboard not available\n      }\n    });\n  });\n})();<\/script>"])), maybeRenderHead(), addAttribute(t("supportFab.title"), "aria-label"), addAttribute(t("a11y.close"), "aria-label"), t("supportFab.title"), t("supportFab.description"), addAttribute(DONATION_LINKS.kofi, "href"), t("supportFab.kofi"), addAttribute(DONATION_LINKS.pixKey, "data-pix"), t("supportFab.pix"), addAttribute(DONATION_LINKS.paypal, "href"), t("supportFab.paypal"), addAttribute(supportPageUrl, "href"), t("supportFab.viewAll"), addAttribute(t("supportFab.openLabel"), "aria-label"), defineScriptVars({ pixKey: DONATION_LINKS.pixKey, copiedText: t("supportFab.copied") }));
}, "/home/runner/work/webutilio/webutilio/src/components/SupportFab.astro", void 0);

const $$Astro$2 = createAstro("https://p3dr-dev.github.io");
const $$VercelAnalytics = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$VercelAnalytics;
  const propsStr = JSON.stringify(Astro2.props);
  const paramsStr = JSON.stringify(Astro2.params);
  return renderTemplate`${renderComponent($$result, "vercel-analytics", "vercel-analytics", { "data-props": propsStr, "data-params": paramsStr, "data-pathname": Astro2.url.pathname })} ${renderScript($$result, "/home/runner/work/webutilio/webutilio/src/components/VercelAnalytics.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/runner/work/webutilio/webutilio/src/components/VercelAnalytics.astro", void 0);

const $$Astro$1 = createAstro("https://p3dr-dev.github.io");
const $$VercelSpeedInsights = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$VercelSpeedInsights;
  const propsStr = JSON.stringify(Astro2.props);
  const paramsStr = JSON.stringify(Astro2.params);
  return renderTemplate`${renderComponent($$result, "vercel-speed-insights", "vercel-speed-insights", { "data-props": propsStr, "data-params": paramsStr, "data-pathname": Astro2.url.pathname })} ${renderScript($$result, "/home/runner/work/webutilio/webutilio/src/components/VercelSpeedInsights.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/runner/work/webutilio/webutilio/src/components/VercelSpeedInsights.astro", void 0);

var __freeze$1 = Object.freeze;
var __defProp$1 = Object.defineProperty;
var __template$1 = (cooked, raw) => __freeze$1(__defProp$1(cooked, "raw", { value: __freeze$1(cooked.slice()) }));
var _a$1;
const $$AdSense = createComponent(($$result, $$props, $$slots) => {
  const client = "ca-pub-7123756460622524";
  return renderTemplate`${renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result2) => renderTemplate(_a$1 || (_a$1 = __template$1(['<meta name="google-adsense-account"', "><script async", ' crossorigin="anonymous"></script>'])), addAttribute(client, "content"), addAttribute(`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`, "src")) })}`}`;
}, "/home/runner/work/webutilio/webutilio/src/components/AdSense.astro", void 0);

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro("https://p3dr-dev.github.io");
const $$Layout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Layout;
  const { title, description, lang, alternates, keywords = [], noindex = false } = Astro2.props;
  const canonicalURL = new URL(Astro2.url.pathname, Astro2.site);
  const defaultKeywords = [
    "online tools",
    "ferramentas online",
    "privacy",
    "privacidade",
    "local processing",
    "processamento local",
    "web utilities",
    "utilitarios web",
    "pwa",
    "offline",
    "converter",
    "compressor",
    "editor"
  ];
  const allKeywords = [.../* @__PURE__ */ new Set([...defaultKeywords, ...keywords])].join(", ");
  const stripBase = (pathname) => {
    const base = "/webutilio".replace(/\/+$/, "");
    return base && pathname.startsWith(base) ? pathname.slice(base.length) || "/" : pathname;
  };
  const pathParts = stripBase(Astro2.url.pathname).split("/").filter(Boolean);
  const hasLangSegment = pathParts.length > 0 && allLangs.includes(pathParts[0]);
  const restParts = hasLangSegment ? pathParts.slice(1) : pathParts;
  const trailingSlash = Astro2.url.pathname.endsWith("/") ? "/" : "";
  const translatePageSlug = (target) => {
    const rest = [...restParts];
    if (rest[0]) {
      const pageKey = Object.keys(pageSlugs).find(
        (key) => Object.values(pageSlugs[key]).includes(rest[0])
      );
      if (pageKey) rest[0] = pageSlugs[pageKey][target];
      if (Object.values(toolBasePath).includes(rest[0])) rest[0] = toolBasePath[target];
    }
    return rest.join("/");
  };
  const alternateUrl = (l) => {
    if (alternates?.[l]) return absoluteUrl(alternates[l]);
    const tail = translatePageSlug(l);
    return absoluteUrl(`/${l}/${tail}${tail && trailingSlash ? trailingSlash : ""}`);
  };
  const defaultAlternateUrl = () => {
    if (alternates?.en) return absoluteUrl(alternates.en);
    const first = alternates ? Object.values(alternates)[0] : void 0;
    return first ? absoluteUrl(first) : alternateUrl("en");
  };
  const skipText = {
    en: "Skip to content",
    pt: "Pular para o conteúdo",
    es: "Saltar al contenido",
    fr: "Passer au contenu",
    de: "Zum Inhalt springen",
    ru: "Перейти к содержанию"
  };
  return renderTemplate(_a || (_a = __template(["<html", '> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="dark light"><meta name="google-site-verification" content="1RTffR8nOmJXM4zANfuZp4wVtcRpKgrJGJw0VPlNOq0"><link rel="icon" type="image/svg+xml"', '><link rel="icon" type="image/png" sizes="192x192"', '><link rel="icon" type="image/png" sizes="512x512"', '><link rel="apple-touch-icon" sizes="180x180"', '><link rel="manifest"', '><link rel="dns-prefetch" href="https://vercel.speed-insights.com"><link rel="dns-prefetch" href="https://va.vercel-scripts.com"><meta name="generator"', '><meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#111827" media="(prefers-color-scheme: dark)"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="robots"', "><script>(function(){", `
			// Register Service Worker
			if ('serviceWorker' in navigator) {
				window.addEventListener('load', () => {
					navigator.serviceWorker.register(swPath).catch(() => {});
				});
			}

			const theme = (() => {
				if (typeof localStorage !== 'undefined' && localStorage.getItem('theme')) {
					return localStorage.getItem('theme');
				}
				if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
					return 'dark';
				}
				return 'light';
			})();

			if (theme === 'light') {
				document.documentElement.classList.remove('dark');
			} else {
				document.documentElement.classList.add('dark');
			}

			const handleToggleClick = () => {
				const element = document.documentElement;
				element.classList.toggle("dark");

				const isDark = element.classList.contains("dark");
				localStorage.setItem("theme", isDark ? "dark" : "light");
			};

			document.addEventListener("click", (e) => {
				if (e.target.closest(".theme-toggle-btn")) {
					handleToggleClick();
				}
			});
		})();</script><title>`, '</title><meta name="description"', '><meta name="keywords"', '><link rel="canonical"', '><meta property="og:title"', '><meta property="og:description"', '><meta property="og:type" content="website"><meta property="og:url"', '><meta property="og:image"', '><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt"', '><meta property="og:site_name" content="SLIT.IO"><meta property="og:locale"', '><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title"', '><meta name="twitter:description"', '><meta name="twitter:image"', '><meta name="twitter:site" content="@slitio">', '<link rel="alternate" hreflang="x-default"', ">", "", "", "", '</head> <body class="bg-gray-50 font-sans text-gray-900 dark:bg-gray-900 dark:text-gray-100"> <a href="#main-content" class="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:top-0 focus:left-0 focus:p-4 focus:bg-white focus:text-purple-600 focus:font-bold focus:ring-2 focus:ring-purple-500"> ', " </a> ", '  <main id="main-content" class="container mx-auto px-6 py-8 min-h-screen"> ', " </main> ", " ", " </body></html>"])), addAttribute(langLocale[lang], "lang"), addAttribute(withBase("/favicon.svg"), "href"), addAttribute(withBase("/static/images/icon-192.png"), "href"), addAttribute(withBase("/static/images/slit_preto.png"), "href"), addAttribute(withBase("/static/images/icon-192.png"), "href"), addAttribute(withBase("/manifest.json"), "href"), addAttribute(Astro2.generator, "content"), addAttribute(noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1", "content"), defineScriptVars({ swPath: withBase("/sw.js") }), title, addAttribute(description, "content"), addAttribute(allKeywords, "content"), addAttribute(canonicalURL, "href"), addAttribute(title, "content"), addAttribute(description, "content"), addAttribute(canonicalURL, "content"), addAttribute(absoluteUrl("/og-image.png"), "content"), addAttribute(title, "content"), addAttribute(ogLocale[lang], "content"), addAttribute(title, "content"), addAttribute(description, "content"), addAttribute(absoluteUrl("/og-image.png"), "content"), (alternates ? allLangs.filter((l) => alternates[l]) : allLangs).map((l) => renderTemplate`<link rel="alternate"${addAttribute(langLocale[l], "hreflang")}${addAttribute(alternateUrl(l), "href")}>`), addAttribute(defaultAlternateUrl(), "href"), renderComponent($$result, "VercelAnalytics", $$VercelAnalytics, {}), renderComponent($$result, "VercelSpeedInsights", $$VercelSpeedInsights, {}), renderComponent($$result, "AdSense", $$AdSense, {}), renderHead(), skipText[lang], renderComponent($$result, "Header", $$Header, { "lang": lang }), renderSlot($$result, $$slots["default"]), renderComponent($$result, "Footer", $$Footer, { "lang": lang }), renderComponent($$result, "SupportFab", $$SupportFab, { "lang": lang }));
}, "/home/runner/work/webutilio/webutilio/src/layouts/Layout.astro", void 0);

export { $$Layout as $, DONATION_LINKS as D, tools as a, getReadingTime as b, getHeadings as c, de as d, getPostSlug as e, getPostAlternates as f, getStaticPaths as g, getBlogPosts as h, en as i, es as j, fr as k, pt as l, ru as m, baseService as n, parseQuality as o, pageSlugs as p, renderBlogPost as r, toolBasePath as t, useTranslations as u };
