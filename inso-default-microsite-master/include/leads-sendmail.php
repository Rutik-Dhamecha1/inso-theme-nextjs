<?php
require $smtp;

$subject = $emailsendername . " | " . $emailsubject;

$toname = $name;
$toemail =  $email;
$mail->setFrom($sendemailid, $emailsendername);

// $mail->addAddress($toemail,$toname);

if ($site == "live") {
	if (strpos($bcc, ",") !== false) {
		$bcclist = explode(",", $bcc);
		for ($i = 0; $i < count($bcclist); $i++) {
			$mail->addBCC($bcclist[$i], $emailsendername);
		}
	} else {
		if ($bcc != "") {
			$mail->addBCC($bcc, $emailsendername);
		}
	}
} else {
	if (strpos($testbcc, ",") !== false) {
		$testbcclist = explode(",", $testbcc);
		for ($i = 0; $i < count($testbcclist); $i++) {
			$mail->addBCC($testbcclist[$i], $emailsendername);
		}
	} else {
		if ($testbcc != "") {
			$mail->addBCC($testbcc, $emailsendername);
		}
	}
}
$mail->Subject = $subject;

$body = "<table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0' bgcolor='#f5f5f5' style='background-color: #f5f5f5; border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt;'>
<tr><td class='wrap' align='center' style='padding: 48px 16px;'>
	<table role='presentation' class='card' width='600' cellpadding='0' cellspacing='0' border='0' bgcolor='#ffffff' style='width: 600px; max-width: 600px; background-color: #ffffff; border: 1px solid #e7e7e7; border-radius: 16px; border-collapse: separate; mso-table-lspace: 0pt; mso-table-rspace: 0pt; box-shadow: 0 4px 24px -2px rgba(17, 17, 22, 0.04), 0 1px 3px rgba(17, 17, 22, 0.02);'>
		<tr><td class='px head' style='padding: 24px 44px; border-radius: 15px 15px 0 0;'>
			<table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0' style='border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt;'>
				<tr>
					<td valign='middle' align='left' style='vertical-align: middle; text-align: left;'>
						<a href='" . $siteurl . "' style='text-decoration:none;vertical-align:top;' target='_blank'>
							<img class='logo' src='" . $imagesurl . "logo.png' width='75' height='72' alt='" . $sitename . "' style='object-fit: contain;display: block; width: auto; height: auto; max-width: 150px; max-height: 72px; border: 0; outline: none; text-decoration: none; -ms-interpolation-mode: bicubic;'>
						</a>
					</td>
					<td align='right' valign='middle' style='vertical-align: middle; text-align: right;'>
						<a href='" . $siteurl . "' target='_blank' style=\"font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 14px; line-height: 14px; font-weight: 600; letter-spacing: 0.5px; color: #121212; white-space: nowrap; text-decoration: none;\">" . $sitename . "</a>
					</td>
				</tr>
			</table>
		</td></tr>
		<tr><td height='1' bgcolor='#e7e7e7' style='height: 1px; background-color: #e7e7e7; font-size: 0; line-height: 0; mso-line-height-rule: exactly;'>&nbsp;</td></tr>
		<tr><td class='px content-cell' style='padding: 42px 48px 0 48px;'>
			<h1 class='h1' style=\"margin: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 24px; line-height: 30px; font-weight: 700; letter-spacing: -0.6px; color: #121212;\">Thank You!</h1>
		</td></tr>
		<tr><td class='px details-wrap' style='padding: 28px 48px 0 48px;'>
			<table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0' style='border-collapse: separate; mso-table-lspace: 0pt; mso-table-rspace: 0pt;'>
				<tr><td class='details-cell' bgcolor='#fafafa' style='padding: 8px 24px; background-color: #fafafa; border: 1px solid #eeeeee; border-radius: 12px;'>
					<table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0' style='border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt;'>
						<tr>
							<td class='d-label' width='38%' valign='middle' style=\"width: 38%; padding: 12px 12px 12px 0; vertical-align: middle; border-bottom: 1px solid #eeeeee; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 14px; line-height: 22px; font-weight: 400; color: #7c7c7c;\">Name</td>
							<td class='d-value' valign='middle' style=\"padding: 12px 0; vertical-align: middle; border-bottom: 1px solid #eeeeee; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 14px; line-height: 22px; font-weight: 600; color: #121212;\">" . $name . "</td>
						</tr>
						<tr>
							<td class='d-label' width='38%' valign='middle' style=\"width: 38%; padding: 12px 12px 12px 0; vertical-align: middle; border-bottom: 1px solid #eeeeee; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 14px; line-height: 22px; font-weight: 400; color: #7c7c7c;\">Mobile Number</td>
							<td class='d-value' valign='middle' style=\"padding: 12px 0; vertical-align: middle; border-bottom: 1px solid #eeeeee; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 14px; line-height: 22px; font-weight: 600; color: #121212; white-space: nowrap;\">" . $phone . "</td>
						</tr>
						<tr>
							<td class='d-label' width='38%' valign='middle' style=\"width: 38%; padding: 12px 12px 12px 0; vertical-align: middle; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 14px; line-height: 22px; font-weight: 400; color: #7c7c7c;\">Email Address</td>
							<td class='d-value' valign='middle' style=\"padding: 12px 0; vertical-align: middle; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 14px; line-height: 22px; font-weight: 600; color: #121212; word-break: break-all;\"><a href='mailto:" . $email . "' style='color: #121212; text-decoration: underline;'>" . $email . "</a></td>
						</tr>
					</table>
				</td></tr>
			</table>
		</td></tr>
		<tr><td class='px meta-cell' align='center' style='padding: 26px 48px 40px 48px; text-align: center;'>
			<p style=\"margin: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 14px; line-height: 22px; font-weight: 400; color: #444444;\">" . $mailmessage . "</p>
		</td></tr>
		<tr><td height='1' bgcolor='#e7e7e7' style='height: 1px; background-color: #e7e7e7; font-size: 0; line-height: 0;'>&nbsp;</td></tr>
		<tr><td class='px foot-cell' bgcolor='#ffffff' align='center' style='padding: 24px 48px 24px 48px; background-color: #ffffff; border-radius: 0 0 15px 15px; text-align: center;'>
			<p style=\"margin: 0 0 16px 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 12px; line-height: 18px; font-weight: 400; letter-spacing: 0.1px; color: #7c7c7c;\">&copy; " . date("Y") . " " . $copyrightname . "</p>";
if ($facebookurl == "" && $twitterurl == "" && $linkedinurl == "" && $youtubeurl == "" && $instagramurl == "") {
} else {
	$body .= "<table role='presentation' align='center' cellpadding='0' cellspacing='0' border='0' style='margin: 0 auto; border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt;'><tr>";
	if ($facebookurl != "") {
		$body .= "<td style='padding: 0 4px 0 0;'><a href='" . $facebookurl . "' target='_blank' title='Facebook' style='display: block; text-decoration: none;'>
							<img src='" . $emailimg . "facebook.png' width='34' height='34' alt='Facebook' style='display:block;width:34px;height:34px;border:0;outline:none;text-decoration:none;'>
						</a></td>";
	}
	if ($twitterurl != "") {
		$body .= "<td style='padding: 0 4px;'><a href='" . $twitterurl . "' target='_blank' title='X' style='display: block; text-decoration: none;'>
							<img src='" . $emailimg . "twitter.png' width='34' height='34' alt='X' style='display:block;width:34px;height:34px;border:0;outline:none;text-decoration:none;'>
						</a></td>";
	}
	if ($instagramurl != "") {
		$body .= "<td style='padding: 0 4px;'><a href='" . $instagramurl . "' target='_blank' title='Instagram' style='display: block; text-decoration: none;'>
							<img src='" . $emailimg . "instagram.png' width='34' height='34' alt='Instagram' style='display:block;width:34px;height:34px;border:0;outline:none;text-decoration:none;'>
						</a></td>";
	}
	if ($youtubeurl != "") {
		$body .= "<td style='padding: 0 4px;'><a href='" . $youtubeurl . "' target='_blank' title='YouTube' style='display: block; text-decoration: none;'>
							<img src='" . $emailimg . "youtube.png' width='34' height='34' alt='YouTube' style='display:block;width:34px;height:34px;border:0;outline:none;text-decoration:none;'>
						</a></td>";
	}
	if ($linkedinurl != "") {
		$body .= "<td style='padding: 0 0 0 4px;'><a href='" . $linkedinurl . "' target='_blank' title='LinkedIn' style='display: block; text-decoration: none;'>
							<img src='" . $emailimg . "linkedin.png' width='34' height='34' alt='LinkedIn' style='display:block;width:34px;height:34px;border:0;outline:none;text-decoration:none;'>
						</a></td>";
	}
	$body .= "</tr></table>";
}
$body .= "</td></tr>
	</table>
</td></tr>
</table>";
$mail->MsgHTML($body);
$sendEmail = $mail->Send();
