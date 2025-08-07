const supabaseAdmin = require("../supabaseAdmin");

const uploadToSupabase = async (bucketName, filePath, file) => {
  const options = { contentType: file.mimetype };

  const { error } = await supabaseAdmin.storage
    .from(bucketName)
    .upload(filePath, file.buffer, options);

  if (error) {
    throw error;
  }

  const publicURL = `${process.env.SUPABASE_URL}/storage/v1/object/public/${bucketName}/${filePath}`;
  return publicURL;
};

const removeFromSupabase = async (bucketName, filePath) => {
  if (!filePath || typeof filePath !== "string") {
    throw new Error("O caminho do arquivo é inválido ou não foi fornecido.");
  }

  const { error } = await supabaseAdmin.storage
    .from(bucketName)
    .remove([filePath]);

  if (error) {
    throw new Error("Falha ao remover arquivo do Supabase: " + error.message);
  }
};

module.exports = { uploadToSupabase, removeFromSupabase };
