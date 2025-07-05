<?php

namespace Esti\GestorProyectosLti\App\Services;

use Esti\GestorProyectosLti\Config\EmailConfig;

use PHPMailer\PHPMailer\Exception;
use PHPMailer\PHPMailer\PHPMailer;

class CorreoService
{
    private PHPMailer $mail;
    private EmailConfig $emailConfig;

    public function __construct()
    {
        $this->emailConfig = new EmailConfig();
        $this->mail = new PHPMailer(exceptions: true);
        $this->configurarServidor();
    }

    private function configurarServidor(): void
    {
        $this->mail->isSMTP();
        $this->mail->Host = $this->emailConfig::HOST;
        $this->mail->SMTPAuth = true;
        $this->mail->Username = $this->emailConfig::USERNAME;
        $this->mail->Password = $this->emailConfig::PASSWORD;
        $this->mail->SMTPSecure = $this->emailConfig::ENCRYPTION;
        $this->mail->Port = $this->emailConfig::PORT;
        $this->mail->setFrom($this->emailConfig::FROM_EMAIL, $this->emailConfig::FROM_NAME);
        $this->mail->CharSet = 'UTF-8';
    }

    public function enviarCorreo(string $email, string $nombre, string $asunto, string $contenidoHTML, string $contenidoTexto): bool
    {
        try {
            $this->mail->clearAddresses();
            $this->mail->addAddress($email, $nombre);
            $this->mail->isHTML(true);
            $this->mail->Subject = $asunto;
            $this->mail->Body = $contenidoHTML;
            $this->mail->AltBody = $contenidoTexto;
            return $this->mail->send();
        } catch (Exception $e) {
            return false;
        }
    }
}
