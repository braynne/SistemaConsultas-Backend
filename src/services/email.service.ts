export const emailService = {
  async enviarCorreo(destinatario: string, asunto: string, contenido: string): Promise<void> {
    console.log('========== EMAIL ==========');
    console.log(`Para: ${destinatario}`);
    console.log(`Asunto: ${asunto}`);
    console.log(contenido);
    console.log('===========================');
  },
};
