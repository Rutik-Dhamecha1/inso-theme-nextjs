<?php require_once("inc-global.php"); ?>
<?php
$page = "home";
$pagetype = "onepage";
$pagename = "Home";
/**JS & CSS**/
$onepagemenu = "yes";
$slider = "yes";
$sliderautoscroll = "no";
$swiperjs = "no";
$popup = "yes";
$counter = "yes";
$accordian = "yes";
$utm = "yes";
?>

<!DOCTYPE html>
<html id="<?php echo $page; ?>" dir="ltr" lang="en-US">

<head>
  <?php require_once $head; ?>
</head>

<body>
  <?php echo $block_body_start; ?>
  <?php require_once $header; ?>

  <section id="section-banner" class="section section-banner p-0">
    <div id="main-slider" class="splide js-scroll fade-in-top scrolled">
      <div class="splide__track">
        <ul class="splide__list">
          <li class="splide__slide">
            <div class="banner-image">
              <picture>
                <source media="(max-width:600px)" srcset="<?php echo $imagesurl; ?>banner/banner-1-sm.webp" type="image/webp">
                <source media="(max-width:1000px)" srcset="<?php echo $imagesurl; ?>banner/banner-1-md.webp" type="image/webp">
                <source media="(max-width:1350px)" srcset="<?php echo $imagesurl; ?>banner/banner-1-lg.webp" type="image/webp">
                <img src="<?php echo $imagesurl; ?>banner/banner-1-xl.webp" width="1920" height="880" alt="Banner" />
              </picture>
            </div>
          </li>
          <li class="splide__slide">
            <div class="banner-image">
              <picture>
                <source media="(max-width:600px)" srcset="<?php echo $imagesurl; ?>banner/banner-2-sm.webp" type="image/webp">
                <source media="(max-width:1000px)" srcset="<?php echo $imagesurl; ?>banner/banner-2-md.webp" type="image/webp">
                <source media="(max-width:1350px)" srcset="<?php echo $imagesurl; ?>banner/banner-2-lg.webp" type="image/webp">
                <img src="<?php echo $imagesurl; ?>banner/banner-2-xl.webp" width="1920" height="880" alt="Banner" />
              </picture>
            </div>
          </li>
        </ul>
      </div>
      <div class="splide__arrows">
        <button class="splide__arrow splide__arrow--prev" type="button" aria-controls="" aria-label="Go to last slide">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-arrow-right">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </button>
        <button class="splide__arrow splide__arrow--next" type="button" aria-controls="" aria-label="Next slide">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-arrow-right">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </button>
      </div>
    </div>
  </section>

  <section id="section-about-us" class="section section-about-us">
    <div class="container">
      <div class="columns is-multiline is-variable is-6 is-vcentered">
        <div class="column is-12-mobile is-12-tablet is-6-desktop is-6-widescreen js-scroll fade-in-left">
          <picture>
            <img src="https://images.unsplash.com/photo-1488972685288-c3fd157d7c7a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" width="600" height="400" alt="About Us Image" />
          </picture>
        </div>
        <div class="column is-12-mobile is-12-tablet is-6-desktop is-6-widescreen js-scroll fade-in-right">
          <div class="section-title">
            <h2>About Us</h2>
            <span class="title-tagline">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span>
          </div>
          <p>Vivamus vel mauris sit amet nulla fermentum feugiat sed ac sem. Nulla erat neque, feugiat eget urna non, iaculis gravida ex. Nullam eu enim nec magna dignissim mattis. Morbi in erat velit. Cras sem est, finibus ac mauris et, lobortis accumsan augue.</p>
          <p>In ultricies quis risus quis commodo. Proin auctor ligula sit amet massa porttitor tincidunt. Integer hendrerit varius facilisis.</p>
          <ul class="list-point">
            <li>Morbi sagittis faucibus risus, non faucibus leo suscipit vitae.</li>
            <li>Nunc eget dolor sit amet tellus commodo tempus.</li>
            <li>Maecenas pulvinar arcu vel velit tincidunt ullamcorper.</li>
            <li>Phasellus mollis molestie efficitur. Nam eget odio dolor.</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section id="section-amenities" class="section section-amenities gray-bg">
    <div class="container">
      <div class="section-title has-text-centered js-scroll fade-in-top">
        <h2>Amenities</h2>
        <span class="title-tagline">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span>
      </div>
      <div class="columns is-mobile is-multiline amenities-cols justify-content-center js-scroll fade-in-bottom">
        <div class="column amenities-col">
          <div class="amenities-block">
            <div class="amenities-icon">
              <img loading="lazy" src="<?php echo $imagesurl; ?>amenities/play-area.svg" width="50" height="50" alt="Amenities Icon">
            </div>
            <span>Kids Play Area</span>
          </div>
        </div>
        <div class="column amenities-col">
          <div class="amenities-block">
            <div class="amenities-icon">
              <img loading="lazy" src="<?php echo $imagesurl; ?>amenities/play-area.svg" width="50" height="50" alt="Amenities Icon">
            </div>
            <span>Kids Play Area</span>
          </div>
        </div>
        <div class="column amenities-col">
          <div class="amenities-block">
            <div class="amenities-icon">
              <img loading="lazy" src="<?php echo $imagesurl; ?>amenities/play-area.svg" width="50" height="50" alt="Amenities Icon">
            </div>
            <span>Kids Play Area</span>
          </div>
        </div>
        <div class="column amenities-col">
          <div class="amenities-block">
            <div class="amenities-icon">
              <img loading="lazy" src="<?php echo $imagesurl; ?>amenities/play-area.svg" width="50" height="50" alt="Amenities Icon">
            </div>
            <span>Kids Play Area</span>
          </div>
        </div>
        <div class="column amenities-col">
          <div class="amenities-block">
            <div class="amenities-icon">
              <img loading="lazy" src="<?php echo $imagesurl; ?>amenities/play-area.svg" width="50" height="50" alt="Amenities Icon">
            </div>
            <span>Kids Play Area</span>
          </div>
        </div>
        <div class="column amenities-col">
          <div class="amenities-block">
            <div class="amenities-icon">
              <img loading="lazy" src="<?php echo $imagesurl; ?>amenities/play-area.svg" width="50" height="50" alt="Amenities Icon">
            </div>
            <span>Kids Play Area</span>
          </div>
        </div>
        <div class="column amenities-col">
          <div class="amenities-block">
            <div class="amenities-icon">
              <img loading="lazy" src="<?php echo $imagesurl; ?>amenities/play-area.svg" width="50" height="50" alt="Amenities Icon">
            </div>
            <span>Kids Play Area</span>
          </div>
        </div>
        <div class="column amenities-col">
          <div class="amenities-block">
            <div class="amenities-icon">
              <img loading="lazy" src="<?php echo $imagesurl; ?>amenities/play-area.svg" width="50" height="50" alt="Amenities Icon">
            </div>
            <span>Kids Play Area</span>
          </div>
        </div>
        <div class="column amenities-col">
          <div class="amenities-block">
            <div class="amenities-icon">
              <img loading="lazy" src="<?php echo $imagesurl; ?>amenities/play-area.svg" width="50" height="50" alt="Amenities Icon">
            </div>
            <span>Kids Play Area</span>
          </div>
        </div>
        <div class="column amenities-col">
          <div class="amenities-block">
            <div class="amenities-icon">
              <img loading="lazy" src="<?php echo $imagesurl; ?>amenities/play-area.svg" width="50" height="50" alt="Amenities Icon">
            </div>
            <span>Kids Play Area</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section id="section-connectivity" class="section section-connectivity section_accordion theme-light-bg theme-padding">
    <div class="columns is-multiline connectivity-cols is-gapless">
      <div class="column is-12-mobile is-12-tablet is-6-desktop is-6-widescreen connectivity-col js-scroll fade-in-left">
        <picture>
          <source media="(max-width:600px)" srcset="<?php echo $imagesurl; ?>connectivity/map-sm.webp" type="image/webp">
          <source media="(max-width:1000px)" srcset="<?php echo $imagesurl; ?>connectivity/map-md.webp" type="image/webp">
          <source media="(max-width:1350px)" srcset="<?php echo $imagesurl; ?>connectivity/map-lg.webp" type="image/webp">
          <img loading="lazy" src="<?php echo $imagesurl; ?>connectivity/map-xl.webp" width="1920" height="880" alt="Banner" />
        </picture>
      </div>
      <div class="column is-12-mobile is-12-tablet is-6-desktop is-6-widescreen connectivity-col">
        <div class="connectivity-detail">
          <div class="section-title js-scroll fade-in-top">
            <h2>Connectivity</h2>
            <span class="title-tagline">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span>
          </div>
          <div class="accordion js-scroll fade-in-bottom">
            <div class="accordion-item is-active">
              <a class="accordion-header is-active" data-toggle="collapse" data-target="#connectivity-content-1">
                <div class="is-align-items-center is-flex is-gap-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="46" height="46" viewBox="0 0 46 46" fill="none">
                    <path d="M28.0823 11.1535H24.6981V7.76928H21.3139V11.1535H17.9297V14.5377H21.3139V17.9219H24.6981V14.5377H28.0823V11.1535Z" stroke="#333333" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
                    <path d="M31.2162 4.38484H34.8465V6.46511V9.35889V44.9961H11.1562V26.1365" stroke="#333333" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
                    <path d="M11.1562 23.2422V17.9202V4.38345H28.3233" stroke="#333333" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
                    <path d="M28.3197 4.38477H11.1526H9.46094V1.00057H36.5345V4.38477H34.8429H31.2126" stroke="#333333" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
                    <path d="M28.0823 44.9961H17.9297V34.8435H28.0823V44.9961Z" stroke="#333333" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
                    <path d="M23 44.9961V40.3496" stroke="#333333" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
                    <path d="M23 37.457V34.8439" stroke="#333333" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
                    <path d="M21.3075 28.0723H14.5391V21.3039H21.3075V28.0723Z" stroke="#333333" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
                    <path d="M31.4559 28.0723H24.6875V21.3039H31.4559V28.0723Z" stroke="#333333" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
                    <path d="M41.6186 28.0723H38.2344V21.3039H41.6186V28.0723Z" stroke="#333333" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
                    <path d="M41.6186 38.2266H38.2344V31.4582H41.6186V38.2266Z" stroke="#333333" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
                    <path d="M29.7633 34.8418H16.2266V31.4576H29.7633V34.8418Z" stroke="#333333" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
                    <path d="M44.9963 44.9961H34.8438V17.9224H44.9963V44.9961Z" stroke="#333333" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
                    <path d="M44.9963 17.9219H34.8438V14.5377H44.9963V17.9219Z" stroke="#333333" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
                    <path d="M7.77482 28.0723H4.39062V21.3039H7.77482V28.0723Z" stroke="#333333" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
                    <path d="M7.77482 38.2266H4.39062V31.4582H7.77482V38.2266Z" stroke="#333333" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
                    <path d="M11.1526 26.1365V44.9961H1V17.9216H11.1526V23.2436" stroke="#333333" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
                    <path d="M11.1526 17.9219H1V14.5377H11.1526V17.9219Z" stroke="#333333" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
                  </svg>
                  <span>Hospital</span>
                </div>
                <svg class="icon icon-keyboard_arrow_down" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                  <path d="M7.41 7.84L12 12.42l4.59-4.58L18 9.25l-6 6-6-6z" />
                </svg>
              </a>
              <div id="connectivity-content-1" class="collapse is-active" data-parent=".accordion">
                <div class="accordion-content">
                  <div class="highlight-item"><span>KEM Hospital</span> <b class="theme-color fw-600">2.0 KM</b></div>
                  <div class="highlight-item"><span>Global Hospital</span> <b class="theme-color fw-600">2.0 KM</b></div>
                  <div class="highlight-item"><span>Wadia Hospital</span> <b class="theme-color fw-600">2.4 KM</b></div>
                  <div class="highlight-item"><span>Tata Memorial Hospital</span> <b class="theme-color fw-600">2.4 KM</b></div>
                  <div class="highlight-item"><span>HN Reliance Foundation Hospitals</span> <b class="theme-color fw-600">4.0 KM</b></div>
                </div>
              </div>
            </div>
            <div class="accordion-item">
              <a class="accordion-header" data-toggle="collapse" data-target="#connectivity-content-2">
                <div class="is-align-items-center is-flex is-gap-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="52" height="46" viewBox="0 0 52 46" fill="none">
                    <path d="M2.01562 37.0946V33.4614C7.55485 33.4614 10.509 31.3779 13.1762 30.3579C18.7119 28.2408 22.9686 29.9344 25.9995 35.2966C29.0303 29.9344 33.2871 28.2408 38.8227 30.3579C41.4899 31.3779 44.4441 33.4614 49.9833 33.4614V37.0946" stroke="#343434" stroke-miterlimit="22.9256" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M26 35.2969V38.4606" stroke="#343434" stroke-miterlimit="22.9256" stroke-linecap="round" stroke-linejoin="round" />
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M26 39.4753C26.759 38.1606 27.9524 37.6016 29.4697 37.6016H51V42.1747H29.4093C28.9721 43.6439 27.6113 44.7154 26 44.7154C24.3887 44.7154 23.028 43.6439 22.5906 42.1747H1V37.6016H22.5303C24.0476 37.6016 25.241 38.1606 26 39.4753Z" stroke="#343434" stroke-miterlimit="22.9256" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M13.7109 10.8359V20.4574C17.4188 22.5981 21.6247 23.7251 25.9061 23.7251C30.1875 23.7251 34.3935 22.5981 38.1012 20.4574V10.9116" stroke="#343434" stroke-miterlimit="22.9256" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M44.0166 8.12988L25.9961 15.7178L7.97559 8.12988L25.9961 0.541992L44.0166 8.12988Z" stroke="#343434" />
                    <path d="M25.9964 8.12891H6.6875V17.6274" stroke="#343434" stroke-miterlimit="22.9256" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M4.39844 24.7427V19.9155C4.39844 18.6578 5.4274 17.6289 6.68502 17.6289C7.94264 17.6289 8.97161 18.658 8.97161 19.9155V24.7427" stroke="#343434" stroke-miterlimit="22.9256" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M4.97656 22.2031H8.40197" stroke="#343434" stroke-miterlimit="22.9256" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                  <span>Education</span>
                </div>
                <svg class="icon icon-keyboard_arrow_down" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                  <path d="M7.41 7.84L12 12.42l4.59-4.58L18 9.25l-6 6-6-6z" />
                </svg>
              </a>
              <div id="connectivity-content-2" class="collapse" data-parent=".accordion">
                <div class="accordion-content">
                  <div class="highlight-item"><span>JBCN</span> <b class="theme-color fw-600">1.2 KM</b></div>
                  <div class="highlight-item"><span>St. Mary's</span> <b class="theme-color fw-600">3.0 KM</b></div>
                  <div class="highlight-item"><span>Christ Church School</span> <b class="theme-color fw-600">3.0 KM</b></div>
                  <div class="highlight-item"><span>Aditya Birla World Academy</span> <b class="theme-color fw-600">3.6 KM</b></div>
                  <div class="highlight-item"><span>Auxilium Convent High School</span> <b class="theme-color fw-600">4.0 KM</b></div>
                  <div class="highlight-item"><span>Don Bosco</span> <b class="theme-color fw-600">5.0 KM</b></div>
                  <div class="highlight-item"><span>Bombay Scottish School</span> <b class="theme-color fw-600">5.0 KM</b></div>
                  <div class="highlight-item"><span>Dhirubhai Ambani International School</span> <b class="theme-color fw-600">8.2 KM</b></div>
                </div>
              </div>
            </div>
            <div class="accordion-item">
              <a class="accordion-header" data-toggle="collapse" data-target="#connectivity-content-3">
                <div class="is-align-items-center is-flex is-gap-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="52" height="46" viewBox="0 0 52 46" fill="none">
                    <path d="M2.01562 37.0946V33.4614C7.55485 33.4614 10.509 31.3779 13.1762 30.3579C18.7119 28.2408 22.9686 29.9344 25.9995 35.2966C29.0303 29.9344 33.2871 28.2408 38.8227 30.3579C41.4899 31.3779 44.4441 33.4614 49.9833 33.4614V37.0946" stroke="#343434" stroke-miterlimit="22.9256" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M26 35.2969V38.4606" stroke="#343434" stroke-miterlimit="22.9256" stroke-linecap="round" stroke-linejoin="round" />
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M26 39.4753C26.759 38.1606 27.9524 37.6016 29.4697 37.6016H51V42.1747H29.4093C28.9721 43.6439 27.6113 44.7154 26 44.7154C24.3887 44.7154 23.028 43.6439 22.5906 42.1747H1V37.6016H22.5303C24.0476 37.6016 25.241 38.1606 26 39.4753Z" stroke="#343434" stroke-miterlimit="22.9256" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M13.7109 10.8359V20.4574C17.4188 22.5981 21.6247 23.7251 25.9061 23.7251C30.1875 23.7251 34.3935 22.5981 38.1012 20.4574V10.9116" stroke="#343434" stroke-miterlimit="22.9256" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M44.0166 8.12988L25.9961 15.7178L7.97559 8.12988L25.9961 0.541992L44.0166 8.12988Z" stroke="#343434" />
                    <path d="M25.9964 8.12891H6.6875V17.6274" stroke="#343434" stroke-miterlimit="22.9256" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M4.39844 24.7427V19.9155C4.39844 18.6578 5.4274 17.6289 6.68502 17.6289C7.94264 17.6289 8.97161 18.658 8.97161 19.9155V24.7427" stroke="#343434" stroke-miterlimit="22.9256" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M4.97656 22.2031H8.40197" stroke="#343434" stroke-miterlimit="22.9256" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                  <span>Education</span>
                </div>
                <svg class="icon icon-keyboard_arrow_down" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                  <path d="M7.41 7.84L12 12.42l4.59-4.58L18 9.25l-6 6-6-6z" />
                </svg>
              </a>
              <div id="connectivity-content-3" class="collapse" data-parent=".accordion">
                <div class="accordion-content">
                  <div class="highlight-item"><span>JBCN</span> <b class="theme-color fw-600">1.2 KM</b></div>
                  <div class="highlight-item"><span>St. Mary's</span> <b class="theme-color fw-600">3.0 KM</b></div>
                  <div class="highlight-item"><span>Christ Church School</span> <b class="theme-color fw-600">3.0 KM</b></div>
                  <div class="highlight-item"><span>Aditya Birla World Academy</span> <b class="theme-color fw-600">3.6 KM</b></div>
                  <div class="highlight-item"><span>Auxilium Convent High School</span> <b class="theme-color fw-600">4.0 KM</b></div>
                  <div class="highlight-item"><span>Don Bosco</span> <b class="theme-color fw-600">5.0 KM</b></div>
                  <div class="highlight-item"><span>Bombay Scottish School</span> <b class="theme-color fw-600">5.0 KM</b></div>
                  <div class="highlight-item"><span>Dhirubhai Ambani International School</span> <b class="theme-color fw-600">8.2 KM</b></div>
                </div>
              </div>
            </div>
            <div class="accordion-item">
              <a class="accordion-header" data-toggle="collapse" data-target="#connectivity-content-4">
                <div class="is-align-items-center is-flex is-gap-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="52" height="46" viewBox="0 0 52 46" fill="none">
                    <path d="M2.01562 37.0946V33.4614C7.55485 33.4614 10.509 31.3779 13.1762 30.3579C18.7119 28.2408 22.9686 29.9344 25.9995 35.2966C29.0303 29.9344 33.2871 28.2408 38.8227 30.3579C41.4899 31.3779 44.4441 33.4614 49.9833 33.4614V37.0946" stroke="#343434" stroke-miterlimit="22.9256" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M26 35.2969V38.4606" stroke="#343434" stroke-miterlimit="22.9256" stroke-linecap="round" stroke-linejoin="round" />
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M26 39.4753C26.759 38.1606 27.9524 37.6016 29.4697 37.6016H51V42.1747H29.4093C28.9721 43.6439 27.6113 44.7154 26 44.7154C24.3887 44.7154 23.028 43.6439 22.5906 42.1747H1V37.6016H22.5303C24.0476 37.6016 25.241 38.1606 26 39.4753Z" stroke="#343434" stroke-miterlimit="22.9256" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M13.7109 10.8359V20.4574C17.4188 22.5981 21.6247 23.7251 25.9061 23.7251C30.1875 23.7251 34.3935 22.5981 38.1012 20.4574V10.9116" stroke="#343434" stroke-miterlimit="22.9256" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M44.0166 8.12988L25.9961 15.7178L7.97559 8.12988L25.9961 0.541992L44.0166 8.12988Z" stroke="#343434" />
                    <path d="M25.9964 8.12891H6.6875V17.6274" stroke="#343434" stroke-miterlimit="22.9256" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M4.39844 24.7427V19.9155C4.39844 18.6578 5.4274 17.6289 6.68502 17.6289C7.94264 17.6289 8.97161 18.658 8.97161 19.9155V24.7427" stroke="#343434" stroke-miterlimit="22.9256" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M4.97656 22.2031H8.40197" stroke="#343434" stroke-miterlimit="22.9256" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                  <span>Education</span>
                </div>
                <svg class="icon icon-keyboard_arrow_down" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                  <path d="M7.41 7.84L12 12.42l4.59-4.58L18 9.25l-6 6-6-6z" />
                </svg>
              </a>
              <div id="connectivity-content-4" class="collapse" data-parent=".accordion">
                <div class="accordion-content">
                  <div class="highlight-item"><span>JBCN</span> <b class="theme-color fw-600">1.2 KM</b></div>
                  <div class="highlight-item"><span>St. Mary's</span> <b class="theme-color fw-600">3.0 KM</b></div>
                  <div class="highlight-item"><span>Christ Church School</span> <b class="theme-color fw-600">3.0 KM</b></div>
                  <div class="highlight-item"><span>Aditya Birla World Academy</span> <b class="theme-color fw-600">3.6 KM</b></div>
                  <div class="highlight-item"><span>Auxilium Convent High School</span> <b class="theme-color fw-600">4.0 KM</b></div>
                  <div class="highlight-item"><span>Don Bosco</span> <b class="theme-color fw-600">5.0 KM</b></div>
                  <div class="highlight-item"><span>Bombay Scottish School</span> <b class="theme-color fw-600">5.0 KM</b></div>
                  <div class="highlight-item"><span>Dhirubhai Ambani International School</span> <b class="theme-color fw-600">8.2 KM</b></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section id="section-floorplans" class="section section-floorplans">
    <div class="theme-padding">
      <div class="section-title has-text-centered js-scroll fade-in-top">
        <h2>Floor Plans</h2>
      </div>
      <div class="columns is-multiline is-tablet row-floorplans is-justify-content-center js-scroll fade-in-bottom">
        <div class="column is-12-mobile is-6-tablet is-4-desktop is-4-widescreen col-floorplans">
          <div class="theme-block">
            <div class="theme-block-img theme-img-animation <?php if (isset($_SESSION) && $_SESSION['eligibility'] == "valid") { ?>eligibility<?php } ?>">
              <picture>
                <img loading="lazy" src="<?php echo $imagesurl; ?>floorplan/thumb/1.webp" width="446" height="456" alt="Floor Plan" />
              </picture>
              <?php if (isset($_SESSION) && $_SESSION['eligibility'] == "valid") { ?>
                <a class="theme-block-icon yBox" href="<?php echo $imagesurl; ?>floorplan/1.webp" data-ybox-group="floor-plan">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-plus">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                </a>
              <?php } else { ?>
                <a href="javascript:void(0)" class="btn btn-primary plan-inquire-btn" onclick="openForm('plans')">Enquire Now</a>
              <?php } ?>
            </div>
          </div>
        </div>
        <div class="column is-12-mobile is-6-tablet is-4-desktop is-4-widescreen col-floorplans">
          <div class="theme-block">
            <div class="theme-block-img theme-img-animation <?php if (isset($_SESSION) && $_SESSION['eligibility'] == "valid") { ?>eligibility<?php } ?>">
              <picture>
                <img loading="lazy" src="<?php echo $imagesurl; ?>floorplan/thumb/1.webp" width="446" height="456" alt="Floor Plan" />
              </picture>
              <?php if (isset($_SESSION) && $_SESSION['eligibility'] == "valid") { ?>
                <a class="theme-block-icon yBox" href="<?php echo $imagesurl; ?>floorplan/1.webp" data-ybox-group="floor-plan">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-plus">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                </a>
              <?php } else { ?>
                <a href="javascript:void(0)" class="btn btn-primary plan-inquire-btn" onclick="openForm('plans')">Enquire Now</a>
              <?php } ?>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section id="section-gallery" class="section section-gallery border-top border-light-gray">
    <div class="container">
      <div class="section-title has-text-centered js-scroll fade-in-top">
        <h2>Gallery</h2>
      </div>
      <div id="gallery-slider" class="splide arrow-bottom js-scroll fade-in-bottom">
        <div class="splide__track">
          <ul class="splide__list">
            <li class="splide__slide">
              <div class="theme-block">
                <div class="theme-block-img">
                  <picture>
                    <img src="<?php echo $imagesurl; ?>gallery/thumb/gallery1-thumb.webp" width="600" height="400" alt="Gallery Image" />
                  </picture>
                  <a class="theme-block-icon yBox" href="<?php echo $imagesurl; ?>gallery/gallery1.webp" data-ybox-group="gallery">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-plus">
                      <line x1="12" y1="5" x2="12" y2="19"></line>
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                  </a>
                </div>
              </div>
            </li>
            <li class="splide__slide">
              <div class="theme-block">
                <div class="theme-block-img">
                  <picture>
                    <img src="<?php echo $imagesurl; ?>gallery/thumb/gallery2-thumb.webp" width="600" height="400" alt="Gallery Image" />
                  </picture>
                  <a class="theme-block-icon yBox" href="<?php echo $imagesurl; ?>gallery/gallery2.webp" data-ybox-group="gallery">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-plus">
                      <line x1="12" y1="5" x2="12" y2="19"></line>
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                  </a>
                </div>
              </div>
            </li>
          </ul>
        </div>
        <div class="splide__arrows">
          <button class="splide__arrow splide__arrow--prev" type="button" aria-controls="" aria-label="Go to last slide">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-arrow-right">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
          <button class="splide__arrow splide__arrow--next" type="button" aria-controls="" aria-label="Next slide">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-arrow-right">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </section>

  <section id="section-counter" class="section section-counter gray-bg">
    <div class="theme-padding">
      <div class="section-title has-text-centered js-scroll fade-in-top">
        <h2>Counter Example</h2>
      </div>
      <div class="js-scroll fade-in-bottom">
        <div class="columns is-multiline about-company-cols">
          <div class="column is-12-mobile is-6-tablet is-6-desktop is-4-widescreen about-company-col">
            <div class="has-text-centered p-6 white-bg">
              <div class="counter-block">
                <h3 class="counter">
                  <span data-purecounter-duration="2.5" data-purecounter-end="9001" class="purecounter">0</span>
                </h3>
                <p>Normal</p>
              </div>
            </div>
          </div>
          <div class="column is-12-mobile is-6-tablet is-6-desktop is-4-widescreen about-company-col">
            <div class="has-text-centered p-6 white-bg">
              <div class="counter-block">
                <h3 class="counter">
                  <span data-purecounter-start="10000" data-purecounter-end="500000" data-purecounter-separator="true" data-purecounter-separatorsymbol="," data-purecounter-once="false" data-purecounter-once="true" class="purecounter" id="myForm3">0</span>
                  <span>+</span>
                </h3>
                <p>Sq.Ft Delivered</p>
              </div>
            </div>
          </div>
          <div class="column is-12-mobile is-6-tablet is-6-desktop is-4-widescreen about-company-col">
            <div class="has-text-centered p-6 white-bg">
              <div class="counter-block">
                <h3 class="counter">
                  <span data-purecounter-duration="2.5" data-purecounter-end="9001.01" class="purecounter" data-purecounter-formater="de-DE" data-purecounter-separator="false" data-purecounter-decimals="2">0</span>
                </h3>
                <p>Testing formater with "de-DE"</p>
              </div>
            </div>
          </div>
          <div class="column is-12-mobile is-6-tablet is-6-desktop is-4-widescreen about-company-col">
            <div class="has-text-centered p-6 white-bg">
              <div class="counter-block">
                <h3 class="counter">
                  <span data-purecounter-duration="3" data-purecounter-start="0" data-purecounter-end="9900000" data-purecounter-currency="$" data-purecounter-decimals="2" data-purecounter-once="true" class="purecounter">0</span>
                </h3>
                <p>Currency Format</p>
              </div>
            </div>
          </div>
          <div class="column is-12-mobile is-6-tablet is-6-desktop is-4-widescreen about-company-col">
            <div class="has-text-centered p-6 white-bg">
              <div class="counter-block">
                <h3 class="counter">
                  <span data-purecounter-end="9900000" class="filesizecount">0</span>
                </h3>
                <p>Filesizing Counter</p>
              </div>
            </div>
          </div>
          <div class="column is-12-mobile is-6-tablet is-6-desktop is-4-widescreen about-company-col">
            <div class="has-text-centered p-6 white-bg">
              <div class="counter-block">
                <h3 class="counter">
                  <span data-purecounter-start="0" data-purecounter-end="1.1" data-purecounter-decimals="1" data-purecounter-separator="." data-purecounter-once="true" class="purecounter">0</span>
                </h3>
                <p>Decimal Counter</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section id="section-tab" class="section section-tab m-0">
    <div class="container">
      <div class="section-title has-text-centered js-scroll fade-in-top">
        <h2>Tab Section</h2>
      </div>
      <div class="tab-details js-scroll fade-in-bottom section1">
        <div class="tab-list-block">
          <ul class="tab-list">
            <li class="tab is-active" onclick="openTab(event,'tab1', 'section1')"><a>Tab 1</a></li>
            <li class="tab" onclick="openTab(event,'tab2', 'section1')"><a>Tab 2</a></li>
            <li class="tab" onclick="openTab(event,'tab3', 'section1')"><a>Tab 3</a></li>
          </ul>
        </div>
        <div class="tab-content">
          <div class="content-tab" id="tab1" style="display:block">
            <p>
              <b>Tab 1</b>
              Lorem ipsum dolor, sit amet consectetur Lorem ipsum dolor sit amet.
            </p>
          </div>
          <div class="content-tab" id="tab2" style="display:none">
            <p>
              <b>Tab 2</b>
              Lorem ipsum dolor sit amet consectetur adipisicing Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae magnam natus ab illum, voluptate id.Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae magnam natus ab illum, voluptate id.
            </p>
          </div>
          <div class="content-tab" id="tab3" style="display:none">
            <p>
              <b>Tab 3</b>
              Lorem ipsum dolor, sit amet consectetur adipisicing Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo ex quaerat tempore officiis ipsam qui, rerum sequi accusamus quibusdam aut Lorem ipsum dolor, sit amet consectetur adipisicing Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo ex quaerat tempore officiis ipsam qui, rerum sequi accusamus quibusdam aut.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <?php require_once $footer; ?>
  <?php require_once $footscripts; ?>
  <script>
    new Splide('#main-slider', {
      gap: '0px',
      type: 'loop',
      autoplay: true,
      perPage: 1,
      pagination: false,
      lazyLoad: 'nearby',
    }).mount();

    new Splide('#gallery-slider', {
      gap: '20px',
      type: 'loop',
      autoplay: true,
      perPage: 3,
      perMove: 1,
      pagination: false,
      lazyLoad: 'nearby',
      breakpoints: {
        1216: {
          perPage: 2,
        },
        768: {
          perPage: 1,
        },
      },
    }).mount();

    function openTab(evt, tabName, sectionClass) {
      let i, x, tablinks;
      let sections = document.querySelectorAll("." + sectionClass);
      sections.forEach(function(section) {
        x = section.querySelectorAll(".content-tab");
        for (i = 0; i < x.length; i++) {
          x[i].style.display = "none";
        }
        tablinks = section.querySelectorAll(".tab");
        for (i = 0; i < tablinks.length; i++) {
          tablinks[i].classList.remove("is-active");
        }
        let selectedTab = section.querySelector("#" + tabName);
        if (selectedTab) {
          selectedTab.style.display = "block";
        }
        evt.currentTarget.classList.add("is-active");
      });
    }
  </script>
  <?php echo $block_body_end; ?>
</body>

</html>