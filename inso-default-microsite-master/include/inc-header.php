<?php if ($captcha) { ?>
  <style>
    .sticky-bottom-form .col-form {
      position: relative;
      width: 16.5%;
      float: left;
      padding: 0 15px;
      margin: 0 0 10px !important;
    }

    @media screen and (max-width: 1024px) {
      .sticky-bottom-form .col-form {
        width: 50%;
        margin: 0 0 15px !important;
      }

      .sticky-bottom-form-inner {
        bottom: -220px;
      }
    }
  </style>
<?php } ?>


<?php


function getRandomValueFromArray($array)
{
  $randomKey = array_rand($array);
  $randomValue = $array[$randomKey];
  return $randomValue;
}

$random_val = getRandomValueFromArray($a);

$message = "Notice: ";
if (!$crmintegration) {
  $message .= "Website has no CRM API integrated. ";
}
if (!$trackercodeintegration) {
  $message .= "Website has no tracker conversion. ";
}
$message .= "Please contact admin.";
if (!$crmintegration || !$trackercodeintegration) { ?>
  <div class="sticky-notice"><span>
      <?= $message; ?>
    </span></div>
<?php } ?>


<header id="header">
  <div class="columns is-vcentered is-mobile is-gapless">
    <div class="column col-header">
      <a href="<?php echo $siteurl; ?>" class="theme-logo">
        <picture>
          <img src="<?php echo $imagesurl; ?>logo.webp" alt="<?php echo $sitename; ?> Logo" width="145" height="70" />
        </picture>
      </a>
    </div>
    <div class="column col-header">
      <div class="theme-menu-wrapper">
        <?php if ($page == "home") { ?>
          <div id="menu-trigger" class="menu-trigger insomenu-bars" onclick="menuresponsive()"> <span></span> </div>
          <nav class="theme-menu">
            <ul>
              <li class="menu-item"> <a class="menu-link active" href="#home" onclick="menuresponsiveclose()">
                  Home
                </a> </li>
              <li class="menu-item"> <a class="menu-link" href="#section-about-us" onclick="menuresponsiveclose()">
                  About Us
                </a> </li>
              <li class="menu-item"> <a class="menu-link" href="#section-amenities" onclick="menuresponsiveclose()">
                  Amenities
                </a> </li>
              <li class="menu-item"> <a class="menu-link" href="#section-connectivity" onclick="menuresponsiveclose()">
                  Connectivity
                </a> </li>
              <li class="menu-item"> <a class="menu-link" href="#section-floorplans" onclick="menuresponsiveclose()">
                  Floor Plans
                </a> </li>
              <li class="menu-item"> <a class="menu-link" href="#section-gallery" onclick="menuresponsiveclose()">
                  Gallery
                </a> </li>
              <li class="menu-item"> <a class="menu-link" href="#footer" onclick="menuresponsiveclose()">
                  Contact Us
                </a> </li>
            </ul>
          </nav>
        <?php } else { ?>
          <div id="menu-trigger" class="menu-trigger insomenu-bars"> <span></span> </div>
          <nav class="theme-menu">
            <ul>
              <li class="menu-item"> <a class="menu-link" href="<?php echo $siteurl; ?>#home" onclick="menuresponsiveclose()">
                  Home
                </a> </li>
              <li class="menu-item"> <a class="menu-link" href="<?php echo $siteurl; ?>#section-about-us" onclick="menuresponsiveclose()">
                  About Us
                </a> </li>
              <li class="menu-item"> <a class="menu-link" href="<?php echo $siteurl; ?>#section-amenities" onclick="menuresponsiveclose()">
                  Amenities
                </a> </li>
              <li class="menu-item"> <a class="menu-link" href="<?php echo $siteurl; ?>#section-connectivity" onclick="menuresponsiveclose()">
                  Connectivity
                </a> </li>
              <li class="menu-item"> <a class="menu-link" href="<?php echo $siteurl; ?>#section-floorplans" onclick="menuresponsiveclose()">
                  Floor Plans
                </a> </li>
              <li class="menu-item"> <a class="menu-link" href="<?php echo $siteurl; ?>#section-gallery" onclick="menuresponsiveclose()">
                  Gallery
                </a> </li>
              <li class="menu-item"> <a class="menu-link" href="<?php echo $siteurl; ?>#footer" onclick="menuresponsiveclose()">
                  Contact Us
                </a> </li>
            </ul>
          </nav>
        <?php } ?>
      </div>
    </div>
  </div>
</header>


<?php if ($page == "home") { ?>

  <?php if ($callingnumber != "") { ?>
    <a href="tel:<?php echo $callingnumber; ?>" class="call-btn">
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="feather feather-phone">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z">
        </path>
      </svg>
    </a>
  <?php } ?>
  <a href="javascript:void(0)" class="btn btn-primary sticky-btn-enquire" onclick="openForm('enquire')">Enquire Now</a>
  <a href="javascript:void(0)" class="btn btn-primary sticky-btn-enquire sticky-brochure" onclick="openForm('brochure')">Download Brochure</a>

  <div id="register-modal" class="theme-modal">
    <div class="theme-modal-background"></div>
    <div class="theme-modal-card">
      <button class="close" aria-label="close" onclick="closeForm()">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-x">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
      <div class="theme-modal-card-body">
        <form class="nobottommargin" id="inquiry" name="scontactform" onsubmit="validateInquiryForm('inquiry')&disableButton()" action="<?php echo $siteurl; ?>include/inc-leads.php" method="post" novalidate autocomplete="off">
          <h3 id="leadmodaltitle" class="modal-title">Enquire Now</h3>
          <div class="columns is-multiline is-mobile is-vcentered row-register">
            <div class="column is-12-mobile is-6-tablet is-6-desktop is-6-widescreen col-register">
              <div class="col-form">
                <input type="text" class="form-control fname" name="fname" id="inquiry-fname" placeholder="First Name*" min-length="1" max-length="100" required />
                <label class="error-msg fnameerror" id="inquiryformerror-1"></label>
              </div>
            </div>
            <div class="column is-12-mobile is-6-tablet is-6-desktop is-6-widescreen col-register">
              <div class="col-form">
                <input type="text" class="form-control lname" name="lname" id="inquiry-lname" placeholder="Last Name*" min-length="1" max-length="100" required />
                <label class="error-msg" id="inquiryformerror-2"></label>
              </div>
            </div>
            <div class="column is-12-mobile is-12-tablet is-12-desktop is-12-widescreen col-register">
              <div class="col-form">
                <input type="text" class="form-control phone numeric custom-phone-control" name="phone" id="inquiry-phone" maxlength="10" placeholder="Mobile Number*" pattern="^[6-9]{6,14}$" required>
                <label class="error-msg" id="inquiryformerror-3"></label>
              </div>
            </div>
            <div class="column is-12-mobile is-12-tablet is-12-desktop is-12-widescreen col-register">
              <div class="col-form">
                <input type="text" class="form-control email" name="email" id="inquiry-email" placeholder="Email Address*" required>
                <label class="error-msg" id="inquiryformerror-4"></label>
              </div>
            </div>
            <?php if ($captcha) { ?>
              <div class="column is-12-mobile is-12-tablet is-12-desktop is-12-widescreen">
                <div class="col-form">
                  <span class="captcha-sticky-query"><?= $math1 ?>+<?= $math2 ?>=</span>
                  <input type="text" class="form-control captcha pl-80" name="captcha" id="inquiry-captcha" oninput="getvalue('inquiry',this.value)" placeholder="" required>
                  <label class="error-msg" id="inquiryformerror-5"></label>
                </div>
                <input type="hidden" id="inquiry-query_result" name="query_result" value="<?= $captcharesult ?>">
              </div>
            <?php } ?>
            <input type="hidden" name="formtype" id="formtype" value="enquire" />
            <input type="hidden" name="tracker_code" value="<?php echo isset($_GET['tracker_code']) ? $_GET['tracker_code'] : ''; ?>">
            <input type="hidden" name="gclid" value="<?php echo isset($_GET['gclid']) ? $_GET['gclid'] : ''; ?>">
            <input type="hidden" name="site_url" value="<?= $url; ?>">
            <input type="hidden" name="contact" value="">
            <input type="hidden" name="random_val" value="<?php echo $random_val; ?>">
            <div class="column is-12-mobile is-12-tablet is-12-desktop is-12-widescreen col-register">
              <button class="btn btn-white full-width inquiry-submit" type="submit" id="inquiry-submit" name="submit" value="submit"><span>Submit</span></button>
            </div>
          </div>
        </form>
      </div>
    </div>
  </div>

  <div id="sticky-bottom-form" class="sticky-bottom-form clearfix">
    <div class="sticky-bottom-form-inner">
      <form class="nobottommargin clearfix" id="contactform-bottom" name="contactform-bottom" onsubmit="validateInquiryForm('inquiry1')&disableButton()" action="<?php echo $siteurl; ?>include/inc-leads.php" novalidate="novalidate" method="post">
        <div class="row-form">
          <div class="col-form-title" onclick="opencForm()">
            <h3>Enquire Now</h3>
            <span class="close-form"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-x">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg></span>
          </div>
          <div class="col-form">
            <input type="text" class="form-control fname" name="fname" id="inquiry1-fname" placeholder="First Name*" min-length="1" max-length="100" required />
            <label class="error-msg" id="inquiry1formerror-1"></label>
          </div>
          <div class="col-form">
            <input type="text" class="form-control fname" name="lname" id="inquiry1-lname" placeholder="Last Name*" min-length="1" max-length="100" required />
            <label class="error-msg" id="inquiry1formerror-2"></label>
          </div>
          <div class="col-form">
            <input type="text" class="form-control phone numeric custom-phone-control" name="phone" id="inquiry1-phone" maxlength="10" placeholder="Mobile Number*" pattern="^[6-9]{6,14}$" required>
            <label class="error-msg" id="inquiry1formerror-3"></label>
          </div>
          <div class="col-form">
            <input type="text" class="form-control email" name="email" id="inquiry1-email" placeholder="Email Address*" required>
            <label class="error-msg" id="inquiry1formerror-4"></label>
          </div>
          <?php if ($captcha) { ?>
            <div class="col-form">
              <span class="captcha-query"><?= $math1 ?>+<?= $math2 ?>=</span>
              <input type="text" class="form-control captcha pl-80" name="captcha" id="inquiry1-captcha" oninput="getvalue('inquiry1',this.value)" placeholder="" required>
              <label class="error-msg" id="inquiry1formerror-5"></label>
            </div>
            <input type="hidden" id="inquiry1-query_result" name="query_result" value="<?= $captcharesult ?>">
          <?php } ?>
          <input type="hidden" name="formtype" id="formtype" value="contact" />
          <input type="hidden" name="tracker_code" value="<?php echo isset($_GET['tracker_code']) ? $_GET['tracker_code'] : ''; ?>">
          <input type="hidden" name="gclid" value="<?php echo isset($_GET['gclid']) ? $_GET['gclid'] : ''; ?>">
          <input type="hidden" name="site_url" value="<?= $url; ?>">
          <input type="hidden" name="contact" value="">
          <input type="hidden" name="random_val" value="<?php echo $random_val; ?>">
          <div class="col-form col-form-btn" id="submit">
            <button id="inquiry1-submit" class="btn btn-white full-width inquiry-submit1" type="submit" value="submit"><span>Submit</span></button>
          </div>
        </div>
      </form>
    </div>
  </div>
<?php } ?>