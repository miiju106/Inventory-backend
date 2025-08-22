function extractPublicId(url) {
  try {
    const parts = url.split("/");
    const filename = parts[parts.length - 1]; 
    const publicId = filename.split(".")[0]; 
    return publicId;
  } catch {
    return null;
  }
}
module.exports = extractPublicId