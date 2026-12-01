package restaraunt.backend.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import jakarta.mail.internet.MimeMessage;

@Service
public class MailService {

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username:}")
    private String mailUsername;

    public MailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public boolean isConfigured() {
        return mailUsername != null && !mailUsername.isBlank();
    }

    public void sendPasswordReset(String to, String link) {
        if (!isConfigured()) {
            throw new IllegalStateException(
                    "Email sending isn't set up yet. Add the sender address and mail password in application.properties, then restart the server."
            );
        }

        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, false, "UTF-8");
            helper.setFrom(mailUsername);
            helper.setTo(to);
            helper.setSubject("Change your Cuisine admin password");
            helper.setText("""
                    <p>Someone asked to change the Cuisine admin password for this email.</p>
                    <p><a href="%s">Change password</a></p>
                    <p>This link expires in 30 minutes. If you didn't ask for it, you can ignore this email.</p>
                    <p>%s</p>
                    """.formatted(link, link), true);
            mailSender.send(message);
        } catch (Exception exception) {
            String detail = exception.getMessage() == null ? "" : exception.getMessage();
            if (detail.contains("Authentication") || detail.contains("Username and Password not accepted") || detail.contains("535")) {
                throw new IllegalStateException(
                        "Gmail rejected the mail password. In Google Account, create an app password and put that in application.properties, then restart the server."
                );
            }
            throw new IllegalStateException("Could not send the reset email. Check the Gmail address and password, then restart the server.");
        }
    }
}
