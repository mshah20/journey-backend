

// CONVERT TO PYTHON'S DJANGO, FLASK, FASTAPI?


// const express = require('express');
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import axios from 'axios';
import * as cheerio from 'cheerio';
import 'dotenv/config';
import admin from "firebase-admin";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const serviceAccount = require("./config/serviceAccountKey.json");

const PORT = process.env.PORT || 3000;

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
});
  
const auth = admin.auth();
const db = admin.firestore();

const app = express();
app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }))
app.use(bodyParser.json())

const linkedInExtract = async (jobURL) => {
    try {
        if (!jobURL.startsWith("https://www.linkedin.com/jobs/view/")) {
            return { status: 400, message: "Invalid URL." }
        }

        // const response = await axios.get(jobURL);
        // const $ = cheerio.load(response.data);

        const html2 = `<!DOCTYPE html>










        <html lang="en">
        
        <head>
            <meta name="pageKey" content="d_jobs_guest_details">
        
            <meta name="robots" content="max-image-preview:large, noarchive">
            <meta name="bingbot" content="max-image-preview:large, archive">
        
            <!---->
            <!---->
            <meta name="locale" content="en_US">
            <!---->
            <meta id="config" data-app-version="2.0.2678" data-call-tree-id="AAZE7Y/kSsEZawqpY8c1CA=="
                data-multiproduct-name="jobs-guest-frontend" data-service-name="jobs-guest-frontend"
                data-browser-id="bacd1dd4-3ebe-42a1-8cc3-6bc18ca70c81" data-enable-page-view-heartbeat-tracking
                data-page-instance="urn:li:page:d_jobs_guest_details;VZDHWkKNTtCf0ZSdQ1HrrA=="
                data-disable-jsbeacon-pagekey-suffix="false" data-member-id="0" data-should-use-full-url-in-pve-path="true"
                data-dna-member-lix-treatment="enabled" data-human-member-lix-treatment="enabled"
                data-dfp-member-lix-treatment="control" data-sync-apfc-headers-lix-treatment="control"
                data-sync-apfc-cb-lix-treatment="control" data-recaptcha-v3-integration-lix-value="control"
                data-network-interceptor-lix-value="control" data-is-epd-audit-event-enabled="false"
                data-is-feed-sponsored-tracking-kill-switch-enabled="false">
        
            <link rel="canonical" href="https://www.linkedin.com/jobs/view/web-developer-at-dataannotation-4304443390">
            <!---->
            <!---->
            <!---->
            <!---->
            <!---->
            <!---->
            <link rel="icon" href="https://static.licdn.com/aero-v1/sc/h/al2o9zrvru7aqj8e1x2rzsrca">
        
        
            <script>
                function getDfd() {let yFn,nFn;const p=new Promise(function(y, n){yFn=y;nFn=n;});p.resolve=yFn;p.reject=nFn;return p;}
                  window.lazyloader = getDfd();
                  window.tracking = getDfd();
                  window.impressionTracking = getDfd();
                  window.ingraphTracking = getDfd();
                  window.appDetection = getDfd();
                  window.pemTracking = getDfd();
            </script>
        
            <!---->
        
        
            <title>DataAnnotation hiring Web Developer in Arizona, United States | LinkedIn</title>
            <meta name="description"
                content="Posted 3:29:03 PM. We are looking for a Web Developer to join our team to train AI models. You will measure the…See this and similar jobs on LinkedIn.">
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <meta name="litmsProfileName" content="jobs-guest-frontend">
            <meta name="clientSideIngraphs" content="1" data-gauge-metric-endpoint="/jobs-guest/api/ingraphs/gauge"
                data-counter-metric-endpoint="/jobs-guest/api/ingraphs/counter">
            <meta charset="utf-8">
        
            <meta property="og:type" content="website">
            <meta property="og:title" content="DataAnnotation hiring Web Developer in Arizona, United States | LinkedIn">
            <meta property="og:url" content="https://www.linkedin.com/jobs/view/web-developer-at-dataannotation-4304443390">
            <meta property="og:description"
                content="Posted 3:29:03 PM. We are looking for a Web Developer to join our team to train AI models. You will measure the…See this and similar jobs on LinkedIn.">
            <meta property="og:image" content="https://static.licdn.com/aero-v1/sc/h/xlk678jv0tjp79pv10kglzkf">
            <meta name="twitter:image" content="https://static.licdn.com/aero-v1/sc/h/xlk678jv0tjp79pv10kglzkf">
            <meta name="twitter:title" content="DataAnnotation hiring Web Developer in Arizona, United States | LinkedIn">
            <meta name="twitter:card" content="summary_large_image">
            <meta name="twitter:site" content="@LinkedIn">
            <meta name="twitter:description"
                content="Posted 3:29:03 PM. We are looking for a Web Developer to join our team to train AI models. You will measure the…See this and similar jobs on LinkedIn.">
        
        
            <meta name="theme-color" content="#293e49">
        
            <meta name="titleId" content="100">
            <meta name="companyId" content="96139831">
            <meta name="industryIds" content="4">
            <meta property="lnkd:url" content="https://www.linkedin.com/jobs/view/4304443390">
        
            <!---->
            <link rel="stylesheet" href="https://static.licdn.com/aero-v1/sc/h/djju4hlr8ivqcs9xcgctihm7r">
        
            <!---->
        </head>
        
        <body dir="ltr">
            <!---->
            <!---->
            <!---->
        
            <!---->
            <!---->
        
        
        
        
            <a href="#main-content" class="skip-link btn-md btn-primary absolute z-11 -top-[100vh] focus:top-0">
                Skip to main content
            </a>
        
            <header
                class="header base-detail-page__header px-mobile-container-padding bg-color-background-container global-alert-offset sticky-header">
        
        
        
        
        
        
        
        
        
        
        
        
        
                <nav class="nav pt-1.5 pb-2 flex items-center justify-between relative flex-nowrap babymamabear:py-1.5
                 nav--minified-mobile 
                
                " aria-label="Primary">
        
                    <a href="/?trk=public_jobs_nav-header-logo" class="nav__logo-link link-no-visited-state z-1 mr-auto min-h-[52px] flex items-center babybear:z-0 hover:no-underline focus:no-underline active:no-underline
                   babymamabear:mr-3" data-tracking-control-name="public_jobs_nav-header-logo" data-tracking-will-navigate>
        
        
        
                        <span class="sr-only">LinkedIn</span>
                        <icon class="nav-logo--inbug flex text-color-brand
                  papabear:hidden mamabear:hidden" data-svg-class-name="h-[34px] w-[34px] babybear:h-[26px] babybear:w-[26px]"
                            data-delayed-url="https://static.licdn.com/aero-v1/sc/h/4zqr0f9jf98vi2nkijyc3bex2"></icon>
                        <icon class="block text-color-brand w-[102px] h-[26px] babybear:hidden" data-test-id="nav-logo"
                            data-delayed-url="https://static.licdn.com/aero-v1/sc/h/8fkga714vy9b2wk5auqo5reeb"></icon>
        
        
                    </a>
        
        
        
        
        
        
        
        
        
                    <section class="search-bar relative flex flex-grow h-[40px] bg-cool-gray-20 min-w-0 max-w-full mx-4 rounded-sm babymamabear:mx-0 babymamabear:mb-1.5 babymamabear:bg-color-transparent babymamabear:w-full babymamabear:flex babymamabear:flex-wrap
                 search-bar--minified-mobile" data-current-search-type="JOBS">
                        <button class="search-bar__placeholder papabear:hidden text-input w-full mt-1.5 !pl-[14px] border-1 border-solid border-color-border-faint rounded-[2px] h-[40px] max-h-[40px] flex items-center overflow-hidden cursor-text" data-tracking-control-name="public_jobs_search-switcher-opener">
                <icon class="text-color-icon w-3 h-3 mr-1" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/397vrsk6op88l4981ji1xe1qt"></icon>
                <div class="search-bar__full-placeholder font-sans text-md text-color-text max-w-[calc(100%-40px)] text-left whitespace-nowrap overflow-hidden text-ellipsis">
        <!---->              Web Developer in Opa-Locka, FL
        <!----><!---->        </div>
                <span class="sr-only">Expand search</span>
              </button>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                        <div class="switcher-tabs__trigger-and-tabs babymamabear:flex">
                            <button aria-expanded="false" class="switcher-tabs__placeholder flex !h-full !py-0 !pl-2 !pr-1.5 border-r-1 border-solid border-r-color-border-faint babymamabear:hidden
                    tab-md papabear:tab-vertical papabear:justify-start cursor-pointer" data-tracking-control-name="public_jobs_switcher-tabs-placeholder" aria-describedby="switcher-description">
                  <span class="switcher-tabs__placeholder-text m-auto"></span>
                  <icon class="switcher-tabs__caret-down-filled onload pointer-events-none block my-auto min-h-[24px] min-w-[24px] h-[24px] babymamabear:hidden" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/1mbz49mpng9yvv8gqs11n7dkx"></icon>
                </button>
                            <div id="switcher-description" class="hidden">This button displays the currently selected search
                                type. When expanded it provides a list of search options that will switch the search inputs to
                                match the current selection. </div>
                            <!---->
                            <div
                                class="switcher-tabs hidden z-[1] w-auto min-w-[160px] mb-1.5 py-1 absolute top-[48px] left-0 border-solid border-1 border-color-border-faint papabear:container-raised babymamabear:static babymamabear:w-[100vw] babymamabear:h-[48px] babymamabear:p-0 overflow-y-hidden overflow-x-auto md:overflow-x-hidden">
                                <ul class="switcher-tabs__list flex flex-1 items-stretch papabear:flex-col" role="tablist">
                                    <li class="switcher-tabs__tab h-[44px] babymamabear:basis-1/2" role="presentation">
                                        <button aria-controls="jobs-search-panel" aria-selected="true" class="switcher-tabs__button w-full h-full
                                tab-md papabear:tab-vertical papabear:justify-start cursor-pointer
                                tab-selected" data-switcher-type="JOBS" data-tracking-control-name="public_jobs_switcher-tabs-jobs-search-switcher" id="job-switcher-tab" role="tab">
                                Jobs
                            </button>
                                    </li>
                                    <li class="switcher-tabs__tab h-[44px] babymamabear:basis-1/2" role="presentation">
                                        <button aria-controls="people-search-panel" aria-selected="false" class="switcher-tabs__button w-full h-full
                                tab-md papabear:tab-vertical papabear:justify-start cursor-pointer
                                " data-switcher-type="PEOPLE" data-tracking-control-name="public_jobs_switcher-tabs-people-search-switcher" id="people-switcher-tab" role="tab">
                                People
                            </button>
                                    </li>
                                    <li class="switcher-tabs__tab h-[44px] babymamabear:basis-1/2" role="presentation">
                                        <button aria-controls="learning-search-panel" aria-selected="false" class="switcher-tabs__button w-full h-full
                                tab-md papabear:tab-vertical papabear:justify-start cursor-pointer
                                " data-switcher-type="LEARNING" data-tracking-control-name="public_jobs_switcher-tabs-learning-search-switcher" id="learning-switcher-tab" role="tab">
                                Learning
                            </button>
                                    </li>
                                </ul>
        
                                <button aria-label="Close" class="switcher-tabs__cancel-btn papabear:hidden block w-6 h-6 m-auto text-color-text-low-emphasis" data-tracking-control-name="public_jobs_switcher-tabs-cancel-search-switcher" type="button">
                      <icon class="switcher-tabs__cancel-icon block w-3 h-3 m-auto onload" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/cs55jggk4p3uqh9ozxdmpvjg7"></icon>
                    </button>
                            </div>
                        </div>
        
        
        
        
        
        
        
        
        
        
        
        
        
                        <section class="base-search-bar w-full h-full" data-searchbar-type="PEOPLE"
                            aria-labelledby="people-switcher-tab" id="people-search-panel" role="tabpanel">
                            <form
                                class="base-search-bar__form w-full flex babymamabear:mx-mobile-container-padding babymamabear:flex-col"
                                role="search" action="/pub/dir"
                                data-tracking-control-name="public_jobs_people-search-bar_base-search-bar-form">
        
        
        
        
        
                                <section
                                    class="dismissable-input text-input !pr-3 bg-color-transparent flex items-center h-[40px] min-w-0 relative babybear:w-full babybear:mb-1 search-input">
                                    <input aria-label="First Name" autocomplete="on" class="dismissable-input__input font-sans text-md text-color-text bg-color-transparent flex items-center flex-1 focus:outline-none placeholder:text-color-text-secondary" data-tracking-control-name="public_jobs_people-search-bar_first-name_dismissable-input" maxlength="500" name="firstName" placeholder="First Name" type="search">
        
                                    <button class="dismissable-input__button text-color-text h-[40px] min-w-[24px] w-[24px] -mr-2 opacity-0 transition-opacity duration-[0.1s] disabled:invisible focus:opacity-100" data-tracking-control-name="public_jobs_people-search-bar_first-name_dismissable-input-clear" type="button">
                  <label class="sr-only">Clear text</label>
                  <icon class="dismissable-input__button-icon" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/cs55jggk4p3uqh9ozxdmpvjg7"></icon>
                </button>
                                </section>
        
        
        
        
        
        
                                <section
                                    class="dismissable-input text-input !pr-3 bg-color-transparent flex items-center h-[40px] min-w-0 relative babybear:w-full babybear:mb-1 search-input">
                                    <input aria-label="Last Name" autocomplete="on" class="dismissable-input__input font-sans text-md text-color-text bg-color-transparent flex items-center flex-1 focus:outline-none placeholder:text-color-text-secondary" data-tracking-control-name="public_jobs_people-search-bar_last-name_dismissable-input" maxlength="500" name="lastName" placeholder="Last Name" type="search">
        
                                    <button class="dismissable-input__button text-color-text h-[40px] min-w-[24px] w-[24px] -mr-2 opacity-0 transition-opacity duration-[0.1s] disabled:invisible focus:opacity-100" data-tracking-control-name="public_jobs_people-search-bar_last-name_dismissable-input-clear" type="button">
                  <label class="sr-only">Clear text</label>
                  <icon class="dismissable-input__button-icon" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/cs55jggk4p3uqh9ozxdmpvjg7"></icon>
                </button>
                                </section>
        
        
        
                                <input name="trk" value="public_jobs_people-search-bar_search-submit" type="hidden">
                                <button class="base-search-bar__submit-btn block basis-[40px] flex-shrink-0 cursor-pointer babymamabear:invisible babymamabear:ml-[-9999px] babymamabear:w-[1px] babymamabear:h-[1px]" aria-label="Search" data-tracking-control-name="public_jobs_people-search-bar_base-search-bar-search-submit" type="submit">
                  <icon class="base-search-bar__search-icon onload mx-auto" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/cb5bsr4tsn2r4sjg9e3ls4tjl"></icon>
                </button>
                            </form>
                        </section>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                        <section class="base-search-bar w-full h-full" data-searchbar-type="JOBS"
                            aria-labelledby="job-switcher-tab" id="jobs-search-panel" role="tabpanel">
                            <form
                                class="base-search-bar__form w-full flex babymamabear:mx-mobile-container-padding babymamabear:flex-col"
                                role="search" action="/jobs/search"
                                data-tracking-control-name="public_jobs_jobs-search-bar_base-search-bar-form">
        
        
        
        
        
        
        
                                <code id="i18n_aria_live_text_no-suggestions" style="display: none"><!--"No suggestions found"--></code>
                                <code id="i18n_aria_live_text_one-suggestion" style="display: none"><!--"One Suggestion. Use up and down keys to navigate"--></code>
                                <code id="i18n_aria_live_text_multiple-suggestions" style="display: none"><!--"Multiple Suggestions. Use up and down keys to navigate"--></code>
        
        
        
        
                                <section
                                    class="dismissable-input text-input !pr-3 bg-color-transparent flex items-center h-[40px] min-w-0 relative babybear:w-full babybear:mb-1 typeahead-input keywords-typeahead-input text-input">
                                    <input aria-autocomplete="list" aria-controls="job-search-bar-keywords-typeahead-list" aria-haspopup="listbox" aria-label="Search job titles or companies" autocomplete="off" class="dismissable-input__input font-sans text-md text-color-text bg-color-transparent flex items-center flex-1 focus:outline-none placeholder:text-color-text-secondary" data-tracking-control-name="public_jobs_dismissable-input" id="job-search-bar-keywords" maxlength="500" name="keywords" placeholder="Search job titles or companies" role="combobox" value="Web Developer" type="search">
        
                                    <!---->
                                    <div
                                        class="typeahead-input__dropdown container-lined absolute top-[calc(100%+3px)] left-0 w-full rounded-b-md rounded-t-none z-[10] overflow-hidden max-w-none babybear:min-w-full babybear:bottom-0 babybear:overflow-y-auto">
                                        <template class="typeahead-item-template">
                                            <li class="typeahead-input__dropdown-item py-1.5 px-2 hover:cursor-pointer hover:bg-color-surface-new-hover hover:border-y-2 hover:border-solid hover:border-color-container-primary"
                                                role="option">
                                                <span class="typeahead-input__dropdown-text font-sans text-sm font-bold text-color-text"></span>
                                            </li>
                                        </template>
        
                                        <ul class="typeahead-input__dropdown-list w-full"
                                            id="job-search-bar-keywords-typeahead-list" role="listbox"></ul>
                                    </div>
                                    <!---->
                                    <button class="dismissable-input__button text-color-text h-[40px] min-w-[24px] w-[24px] -mr-2 opacity-0 transition-opacity duration-[0.1s] disabled:invisible focus:opacity-100" data-tracking-control-name="public_jobs_dismissable-input-clear" type="button">
                  <label class="sr-only">Clear text</label>
                  <icon class="dismissable-input__button-icon" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/cs55jggk4p3uqh9ozxdmpvjg7"></icon>
                </button>
                                </section>
        
        
                                <!---->
        
        
        
        
        
                                <code id="i18n_aria_live_text_no-suggestions" style="display: none"><!--"No suggestions found"--></code>
                                <code id="i18n_aria_live_text_one-suggestion" style="display: none"><!--"One Suggestion. Use up and down keys to navigate"--></code>
                                <code id="i18n_aria_live_text_multiple-suggestions" style="display: none"><!--"Multiple Suggestions. Use up and down keys to navigate"--></code>
        
        
        
        
                                <section
                                    class="dismissable-input text-input !pr-3 bg-color-transparent flex items-center h-[40px] min-w-0 relative babybear:w-full babybear:mb-1 typeahead-input location-typeahead-input">
                                    <input aria-autocomplete="list" aria-controls="job-search-bar-location-typeahead-list" aria-haspopup="listbox" aria-label="Location" autocomplete="off" class="dismissable-input__input font-sans text-md text-color-text bg-color-transparent flex items-center flex-1 focus:outline-none placeholder:text-color-text-secondary" data-tracking-control-name="public_jobs_dismissable-input" id="job-search-bar-location" maxlength="500" name="location" placeholder="Location" role="combobox" value="Opa-Locka, FL" type="search">
        
                                    <!---->
                                    <div
                                        class="typeahead-input__dropdown container-lined absolute top-[calc(100%+3px)] left-0 w-full rounded-b-md rounded-t-none z-[10] overflow-hidden max-w-none babybear:min-w-full babybear:bottom-0 babybear:overflow-y-auto">
                                        <template class="typeahead-item-template">
                                            <li class="typeahead-input__dropdown-item py-1.5 px-2 hover:cursor-pointer hover:bg-color-surface-new-hover hover:border-y-2 hover:border-solid hover:border-color-container-primary"
                                                role="option">
                                                <span class="typeahead-input__dropdown-text font-sans text-sm font-bold text-color-text"></span>
                                            </li>
                                        </template>
        
                                        <ul class="typeahead-input__dropdown-list w-full"
                                            id="job-search-bar-location-typeahead-list" role="listbox"></ul>
                                    </div>
                                    <!---->
                                    <button class="dismissable-input__button text-color-text h-[40px] min-w-[24px] w-[24px] -mr-2 opacity-0 transition-opacity duration-[0.1s] disabled:invisible focus:opacity-100" data-tracking-control-name="public_jobs_dismissable-input-clear" type="button">
                  <label class="sr-only">Clear text</label>
                  <icon class="dismissable-input__button-icon" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/cs55jggk4p3uqh9ozxdmpvjg7"></icon>
                </button>
                                </section>
        
        
                                <input name="geoId" value="100175573" type="hidden">
        
                                <input name="trk" value="public_jobs_jobs-search-bar_search-submit" type="hidden">
                                <button class="base-search-bar__submit-btn block basis-[40px] flex-shrink-0 cursor-pointer babymamabear:invisible babymamabear:ml-[-9999px] babymamabear:w-[1px] babymamabear:h-[1px]" aria-label="Search" data-tracking-control-name="public_jobs_jobs-search-bar_base-search-bar-search-submit" type="submit">
                  <icon class="base-search-bar__search-icon onload mx-auto" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/cb5bsr4tsn2r4sjg9e3ls4tjl"></icon>
                </button>
                            </form>
                        </section>
        
        
        
        
        
        
        
        
        
        
        
                        <section class="base-search-bar w-full h-full" data-searchbar-type="LEARNING"
                            aria-labelledby="learning-switcher-tab" id="learning-search-panel" role="tabpanel">
                            <form
                                class="base-search-bar__form w-full flex babymamabear:mx-mobile-container-padding babymamabear:flex-col"
                                role="search" action="/learning/search"
                                data-tracking-control-name="public_jobs_learning-search-bar_base-search-bar-form">
        
        
        
        
        
                                <section
                                    class="dismissable-input text-input !pr-3 bg-color-transparent flex items-center h-[40px] min-w-0 relative babybear:w-full babybear:mb-1 search-input">
                                    <input aria-label="Search skills, subjects, or software" autocomplete="on" class="dismissable-input__input font-sans text-md text-color-text bg-color-transparent flex items-center flex-1 focus:outline-none placeholder:text-color-text-secondary" data-tracking-control-name="public_jobs_learning-search-bar_keywords_dismissable-input" maxlength="500" name="keywords" placeholder="Search skills, subjects, or software" value="Web Developer" type="search">
        
                                    <button class="dismissable-input__button text-color-text h-[40px] min-w-[24px] w-[24px] -mr-2 opacity-0 transition-opacity duration-[0.1s] disabled:invisible focus:opacity-100" data-tracking-control-name="public_jobs_learning-search-bar_keywords_dismissable-input-clear" type="button">
                  <label class="sr-only">Clear text</label>
                  <icon class="dismissable-input__button-icon" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/cs55jggk4p3uqh9ozxdmpvjg7"></icon>
                </button>
                                </section>
        
        
                                <input class="nav__search-uoo" name="upsellOrderOrigin" type="hidden">
        
        
                                <input name="trk" value="public_jobs_learning-search-bar_search-submit" type="hidden">
                                <button class="base-search-bar__submit-btn block basis-[40px] flex-shrink-0 cursor-pointer babymamabear:invisible babymamabear:ml-[-9999px] babymamabear:w-[1px] babymamabear:h-[1px]" aria-label="Search" data-tracking-control-name="public_jobs_learning-search-bar_base-search-bar-search-submit" type="submit">
                  <icon class="base-search-bar__search-icon onload mx-auto" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/cb5bsr4tsn2r4sjg9e3ls4tjl"></icon>
                </button>
                            </form>
                        </section>
        
        
        
                        <div aria-live="polite" class="search-bar__live-text sr-only" role="status"></div>
        
        
                    </section>
        
        
                    <!---->
                    <div class="nav__cta-container order-3 flex gap-x-1 justify-end min-w-[100px] flex-nowrap flex-shrink-0 babybear:flex-wrap flex-2
                   babymamabear:min-w-[50px] ">
        
        
        
        
        
                        <a class="nav__button-secondary btn-secondary-emphasis ml-3 btn-md"
                            href="https://www.linkedin.com/login?emailAddress=&amp;fromSignIn=&amp;fromSignIn=true&amp;session_redirect=https%3A%2F%2Fwww.linkedin.com%2Fjobs%2Fview%2F4304443390&amp;trk=public_jobs_nav-header-signin"
                            data-tracking-control-name="public_jobs_nav-header-signin" data-tracking-will-navigate
                            data-tracking-client-ingraph>
                            Sign in
                        </a>
        
        
        
        
                        <a class="nav__button-tertiary btn-primary btn-md"
                            href="https://www.linkedin.com/signup/cold-join?source=jobs_registration&amp;session_redirect=https%3A%2F%2Fwww.linkedin.com%2Fjobs%2Fview%2F4304443390&amp;trk=public_jobs_nav-header-join"
                            data-tracking-control-name="public_jobs_nav-header-join" data-test-live-nav-primary-cta
                            data-tracking-will-navigate data-tracking-client-ingraph>
                            Register now
                            <!----> </a>
        
        
                        <!---->
                        <a aria-label="Sign in" class="nav__link-person papabear:hidden mamabear:hidden"
                            data-tracking-control-name="public_jobs_nav-header-signin" data-tracking-will-navigate
                            href="https://www.linkedin.com/login?emailAddress=&amp;fromSignIn=&amp;fromSignIn=true&amp;session_redirect=https%3A%2F%2Fwww.linkedin.com%2Fjobs%2Fview%2F4304443390&amp;trk=public_jobs_nav-header-signin">
        
                            <img class="inline-block relative
                  rounded-[50%]
                  w-4 h-4
                  bg-color-entity-ghost-background" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/9c8pery4andzj6ohjkjp54ma2" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/9c8pery4andzj6ohjkjp54ma2" alt>
        
                  </a>
                    </div>
        
                    <!---->
                    <!---->
                </nav>
        
        
            </header>
        
        
            <!---->
        
            <!---->
            <main class="main papabear:flex papabear:mx-auto papabear:pt-desktop-content-top-margin mamabear:pt-desktop-content-top-margin
                " id="main-content" role="main">
                <section class="core-rail mx-auto papabear:w-core-rail-width mamabear:max-w-[790px] babybear:max-w-[790px]">
        
        
        
        
                    <div class="details mx-details-container-padding">
        
        
        
        
        
                        <section class="sub-nav-cta global-alert-offset" data-impression-id="public_jobs_sub-nav-cta">
                            <div class="sub-nav-cta__content">
        
        
        
                                <img class="artdeco-entity-image artdeco-entity-image--square-3
                   sub-nav-cta__image" data-delayed-url="https://media.licdn.com/dms/image/v2/D560BAQGKqLvQGwC3zg/company-logo_100_100/B56ZfRMtH6HUAU-/0/1751561458436/dataannotationtech_logo?e=2147483647&amp;v=beta&amp;t=tW1D6LXbvVVnNgn7S9LDHUSmbWTU7JaGEjyBOihkbSg" data-ghost-classes="artdeco-entity-image--ghost" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/aajlclc14rr2scznz5qm2rj9u" alt="DataAnnotation">
        
                                <div class="sub-nav-cta__text-container">
                                    <h3 class="sub-nav-cta__header">Web Developer</h3>
                                    <div class="sub-nav-cta__sub-text-container">
                                        <a href="https://www.linkedin.com/company/dataannotationtech?trk=public_jobs_sub-nav-cta-optional-url"
                                            class="sub-nav-cta__optional-url" title="DataAnnotation"
                                            data-tracking-control-name="public_jobs_sub-nav-cta-optional-url"
                                            data-tracking-will-navigate>DataAnnotation</a>
        
                                        <span class="sub-nav-cta__meta-text">Arizona, United States</span>
                                    </div>
                                </div>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                <code id="applyUrl" style="display: none"><!--"https://www.linkedin.com/jobs/view/externalApply/4304443390?url=https%3A%2F%2Fapp%2Edataannotation%2Etech%2Fworker_signup%3Fprojects%3DPROG_SA%26worker_src%3DL%26utm_source%3Dlinkedin%26utm_medium%3Dlisting%26utm_campaign%3Dcoder%26utm_adgroup%3Dweb_developer%26utm_content%3DUnited_States%26jt%3DWeb%2520Developer&urlHash=2uAi"--></code>
                                <button class="sign-up-modal__outlet btn-md btn-primary" data-modal="sign-up-modal-outlet" data-impression-id="public_jobs_apply-link-offsite_sign-up-modal" data-tracking-control-name="public_jobs_apply-link-offsite_sign-up-modal" id="topbar-apply">
              Apply
              <icon data-svg-class-name="apply-button__offsite-apply-icon-svg" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/23svd9ojlfrax9l62f8xc1zi6"></icon>
            </button>
        
        
        
                                <div class>
                                    <!---->
                                    <div id="sign-up-modal" class="modal sign-up-modal " data-outlet="sign-up-modal-outlet">
                                        <!---->
                                        <div class="modal__overlay flex items-center bg-color-background-scrim justify-center fixed bottom-0 left-0 right-0 top-0 opacity-0 invisible pointer-events-none z-[1000] transition-[opacity] ease-[cubic-bezier(0.25,0.1,0.25,1.0)] duration-[0.17s]
                    py-4
                    " aria-hidden="true">
                                            <section aria-modal="true" role="dialog"
                                                aria-labelledby="sign-up-modal-modal-header" tabindex="-1" class="max-h-full modal__wrapper overflow-auto p-0 bg-color-surface max-w-[1128px] min-h-[160px] relative scale-[0.25] shadow-sm shadow-color-border-faint transition-[transform] ease-[cubic-bezier(0.25,0.1,0.25,1.0)] duration-[0.33s] focus:outline-0
                       modal__wrapper--with-footer flex flex-col
                      w-[552px] babybear:w-[360px]
                      
                      rounded-md">
                                                <header class="modal__header flex items-center justify-between py-1.5 px-3
                          ">
                                                    <h2 id="sign-up-modal-modal-header"
                                                        class="modal__title font-normal leading-open text-color-text text-lg">
                                                    </h2>
                                                    <button class="modal__dismiss modal__dismiss--with-icon btn-tertiary h-[40px] w-[40px] p-0 rounded-full indent-0
                              " aria-label="Dismiss" data-tracking-control-name="public_jobs_apply-link-offsite_sign-up-modal_modal_dismiss" type="button">
                              <icon class="modal__dismiss-icon relative top-[2px]" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/gs508lg3t2o81tq7pmcgn6m2"></icon>
                          </button>
                                                    <!---->
                                                </header>
                                                <div class="modal__main w-full flex-1">
        
        
                                                    <div class="loader loader--absolute">
                                                        <div class="loader__container mb-2 overflow-hidden">
                                                            <icon
                                                                class="loader__icon inline-block loader__icon--muted text-color-icon-active"
                                                                data-delayed-url="https://static.licdn.com/aero-v1/sc/h/ddi43qwelxeqjxdd45pe3fvs1"
                                                                data-svg-class-name="loader__icon-svg--small fill-currentColor h-[30px] min-h-[30px] w-[30px] min-w-[30px]">
                                                            </icon>
                                                        </div>
                                                    </div>
        
                                                    <code id="registrationUrl" style="display: none"><!--"https://www.linkedin.com/signup/api/cors/createAccount?trk=public_jobs_apply-link-offsite_sign_up_modal"--></code>
                                                    <code id="i18nBtnTextAgree" style="display: none"><!--"Agree & Join"--></code>
                                                    <code id="i18nBtnTextContinue" style="display: none"><!--"Continue"--></code>
                                                    <code id="redirectOnModalClose" style="display: none"><!--false--></code>
                                                    <div class="sign-up-modal__body">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                        <code id="dust-var-fpLixTreatment" style="display: none"><!--""--></code>
                                                        <code id="dust-var-pemDegradationTrackingTreatment" style="display: none"><!--""--></code>
                                                        <code id="dust-var-isMobile" style="display: none"><!--false--></code>
        
                                                        <code id="dust-var-isSplitJoinForm" style="display: none"><!--true--></code>
                                                        <code id="i18n_continue" style="display: none"><!--"Continue"--></code>
        
                                                        <code id="dust-var-cancelOnboardingRedirect" style="display: none"><!--false--></code>
                                                        <code id="dust-var-postOnboardingRedirectUrl" style="display: none"><!--"https://www.linkedin.com/jobs/view/web-developer-at-dataannotation-4304443390"--></code>
                                                        <code id="dust-var-source" style="display: none"><!--""--></code>
        
                                                        <code id="dust-var-isInlineError" style="display: none"><!--false--></code>
        
                                                        <code id="dust-var-hasShowPassword" style="display: none"><!--false--></code>
        
                                                        <code id="dust-var-invitationId" style="display: none"><!--""--></code>
                                                        <code id="dust-var-sharedKey" style="display: none"><!--""--></code>
        
                                                        <code id="dust-var-sendConfirmationEmail" style="display: none"><!--true--></code>
        
                                                        <code id="dust-var-isInstantThirdPartyBtnEnabled" style="display: none"><!--"true"--></code>
        
                                                        <code id="dust-var-hasMultipleSocialJoin" style="display: none"><!--false--></code>
        
                                                        <code id="dust-var-isTimeStoneIntegrationEnabled" style="display: none"><!--false--></code>
        
                                                        <code id="dust-var-useGoogleGSI" style="display: none"><!--"true"--></code>
                                                        <code id="dust-var-loginCsrfParam" style="display: none"><!--"bacd1dd4-3ebe-42a1-8cc3-6bc18ca70c81"--></code>
                                                        <code id="dust-var-shouldShowKoreaConsent" style="display: none"><!--false--></code>
        
                                                        <code id="dust-var-apfcDf" style="display: none"><!--""--></code>
                                                        <code id="apfcDfPK" style="display: none"><!--""--></code>
                                                        <code id="apfcDfPKV" style="display: none"><!---1--></code>
        
                                                        <code id="shouldSignInOnDuplicateAccount" style="display: none"><!--false--></code>
                                                        <code id="signInOnDuplicateAccountUrl" style="display: none"><!--"/checkpoint/lg/login-submit"--></code>
        
                                                        <code id="trackingPrefix" style="display: none"><!--"public_jobs_apply-link-offsite_sign_up_modal"--></code>
        
                                                        <!---->
                                                        <code id="dust-var-shouldShowPasswordFieldOnEmailPhoneInput" style="display: none"><!--false--></code>
                                                        <code id="isCorpNetwork" style="display: none"><!--"false"--></code>
                                                        <code id="dust-var-nameInferenceTreatment" style="display: none"><!--"control"--></code>
                                                        <code id="dust-var-isCaptchaChallengePrefetchEnabled" style="display: none"><!--false--></code>
                                                        <code id="dust-var-shouldIgnoreGoogleOneTapInstanceError" style="display: none"><!--false--></code>
        
                                                        <form class="join-form" action="/signup/api/cors/createAccount"
                                                            method="post">
        
                                                            <h4 class="sign-up-modal__header">
                                                                <strong>Join or sign in to find your next job</strong></h4>
                                                            <p class="sign-up-modal__sub-header">Join to apply for the
                                                                <strong>Web Developer</strong> role at
                                                                <strong>DataAnnotation</strong></p>
        
        
                                                            <div class="profile-card hidden">
                                                                <div class="profile-card__content">
                                                                    <img class="profile-card__photo" alt="Profile photo">
                                                                    <button class="profile-card__edit-icon" aria-label="Edit profile photo" data-tracking-control-name="public_jobs_apply-link-offsite_sign_up_modal_join-form-profile-card-edit-photo" title="Edit profile photo" type="button">
                        <icon data-delayed-url="https://static.licdn.com/aero-v1/sc/h/5oas73nreunfgygkpe5iwmgrs"></icon>
                      </button>
                                                                    <div class="profile-card__info">
                                                                        <h3 class="profile-card__info-name"></h3>
                                                                        <p class="profile-card__info-email"></p>
                                                                    </div>
                                                                    <button class="profile-card__not-you" data-tracking-control-name="public_jobs_apply-link-offsite_sign_up_modal_join-form-profile-card-not-you" type="button">
                              Not you?
                      </button>
                                                                </div>
                                                                <div class="profile-card__edit-photo-modal hidden">
                                                                    <div class="profile-card__edit-photo-content">
                                                                        <div class="profile-card__edit-photo-remove">
                                                                            <button class="profile-card__edit-photo-text" data-tracking-control-name="public_jobs_apply-link-offsite_sign_up_modal_join-form-profile-card-remove-photo" type="button">
                            Remove photo
                          </button>
                                                                        </div>
                                                                        <div class="profile-card__edit-photo-cancel">
                                                                            <button aria-label="Cancel" class="profile-card__edit-photo-cancel-icon" data-tracking-control-name="public_jobs_apply-link-offsite_sign_up_modal_join-form-profile-card-edit-photo-cancel" title="Cancel" type="button">
                            <icon data-delayed-url="https://static.licdn.com/aero-v1/sc/h/gs508lg3t2o81tq7pmcgn6m2"></icon>
                          </button>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
        
                                                            <!---->
        
                                                            <div class="alert hidden" role="alert" tabindex="-1">
                                                                <div class="wrapper">
                                                                    <p class="alert-content">
        
                                                                    </p>
                                                                </div>
                                                            </div>
        
        
                                                            <section class="join-form__form-body  join-form__form-body--gsi">
                                                                <!---->
                                                                <div
                                                                    class="join-form__form-input-container join-form__form-input-container--is-hidden join-form__form-input-container--is-last-section">
        
        
        
        
        
        
        
        
        
        
                                                                    <div class="input ">
        
                                                                        <!---->
                                                                        <input class="input__input" autocomplete="on" data-tracking-control-name="public_jobs_apply-link-offsite_sign_up_modal_join-form-name_first-name" required id="first-name" name="first-name" placeholder=" " type="text">
                                                                        <!---->
                                                                        <label class="input__label " for="first-name">First name</label>
        
        
                                                                    </div>
        
        
                                                                    <div class="input ">
        
                                                                        <!---->
                                                                        <input class="input__input" autocomplete="on" data-tracking-control-name="public_jobs_apply-link-offsite_sign_up_modal_join-form-name_last-name" required id="last-name" name="last-name" placeholder=" " type="text">
                                                                        <!---->
                                                                        <label class="input__label " for="last-name">Last name</label>
        
        
                                                                    </div>
        
        
                                                                </div>
        
                                                                <div class="join-form__form-input-container ">
        
                                                                    <div class="input ">
        
                                                                        <!---->
                                                                        <input class="input__input" data-tracking-control-name="public_jobs_apply-link-offsite_sign_up_modal_join-form-email-or-phone_email-or-phone" required id="email-or-phone" name="email-or-phone" placeholder=" ">
                                                                        <datalist id="email-domains"></datalist>
                                                                        <label class="input__label " for="email-or-phone">Email</label>
        
        
                                                                    </div>
        
        
        
        
        
        
        
        
        
                                                                    <code id="i18n_hide_password_aria_label" style="display: none"><!--"Hide your LinkedIn password"--></code>
                                                                    <code id="i18n_show_password_aria_label" style="display: none"><!--"Show your LinkedIn password"--></code>
        
        
                                                                    <div class="input ">
        
                                                                        <!---->
                                                                        <input class="input__input" autocomplete="new-password" data-tracking-control-name="public_jobs_apply-link-offsite_sign_up_modal_join-form-password_password" required id="password" name="password" placeholder=" " type="password">
                                                                        <!---->
                                                                        <label class="input__label " for="password">Password (6+ characters)</label>
        
        
                                                                    </div>
        
        
        
                                                                    <!---->
                                                                </div>
        
        
        
        
        
        
        
                                                                <!---->
        
        
                                                                <div class="pt-4" id="join-form__legal-agreement-padding"></div>
                                                                <div class="join-form__form-body-agreement join-form__form-body-agreement--is-hidden"
                                                                    id="join-form__step_2_agreement">
                                                                    By clicking Agree & Join, you agree to the LinkedIn <a
                                                                        href="https://www.linkedin.com/legal/user-agreement?trk=public_jobs_apply-link-offsite_join-form-user-agreement"
                                                                        class="join-form__form-body-agreement-item-link"
                                                                        target="_blank" data-tracking-will-navigate="true"
                                                                        data-tracking-control-name="public_jobs_apply-link-offsite_join-form-user-agreement">User
                                                                        Agreement</a>, <a
                                                                        href="https://www.linkedin.com/legal/privacy-policy?trk=public_jobs_apply-link-offsite_join-form-privacy-policy"
                                                                        class="join-form__form-body-agreement-item-link"
                                                                        target="_blank" data-tracking-will-navigate="true"
                                                                        data-tracking-control-name="public_jobs_apply-link-offsite_join-form-privacy-policy">Privacy
                                                                        Policy</a> and <a
                                                                        href="https://www.linkedin.com/legal/cookie-policy?trk=public_jobs_apply-link-offsite_join-form-cookie-policy"
                                                                        class="join-form__form-body-agreement-item-link"
                                                                        target="_blank" data-tracking-will-navigate="true"
                                                                        data-tracking-control-name="public_jobs_apply-link-offsite_join-form-cookie-policy">Cookie
                                                                        Policy</a>.
                                                                </div>
        
        
        
        
        
                                                                <button id="join-form-submit-continue" class="join-form__join-btn join-form__form-body-submit-button" value="Continue" data-tracking-litms data-tracking-control-name="jobs-guest-frontend_join-form-submit" type="submit">
                        Continue
                      </button>
                                                                <button id="join-form-submit-agree" class="join-form__join-btn join-form__form-body-submit-button sign-up-modal__elt-is-hidden" value="Agree &amp; Join" data-tracking-litms data-tracking-control-name="jobs-guest-frontend_join-form-submit" type="submit">
                        Agree & Join
                      </button>
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                                <code id="dust-var-callbackUrl" style="display: none"><!--""--></code>
                                                                <code id="dust-var-authUrl" style="display: none"><!--""--></code>
                                                                <code id="dust-var-isSmartLockEnabled" style="display: none"><!--"false"--></code>
                                                                <code id="dust-var-useStandaloneLibrary" style="display: none"><!--"true"--></code>
                                                                <code id="dust-var-joinBtnProvider" style="display: none"><!--"GOOGLE"--></code>
        
                                                                <code id="i18n_third_party_join_error-message-facebook" style="display: none"><!--"Sorry, we were unable to pull in your Facebook information. Please try again."--></code>
                                                                <code id="i18n_third_party_join_error-message-google" style="display: none"><!--"Sorry, we were unable to pull in your Google information. Please try again."--></code>
                                                                <code id="i18n_third_party_join_error-message-wechat" style="display: none"><!--"Sorry, we were unable to pull in your Wechat information. Please try again."--></code>
        
                                                                <div class="third-party-join__container ">
                                                                    <div class="third-party-join__reg-option">
                                                                        <span class="third-party-join__line-wrapper">
                      <span class="third-party-join__line"></span>
                                                                        </span>
                                                                        <span class="third-party-join__content">
                      <span class="third-party-join__or-span">or</span>
                                                                        </span>
                                                                    </div>
                                                                    <!---->
                                                                    <div class="third-party-join__gsi-btn-container"
                                                                        data-lib-src-path="https://static.licdn.com/aero-v1/sc/h/29rdkxlvag0d3cpj96fiilbju">
                                                                    </div>
        
                                                                    <!---->
                                                                    <!---->
                                                                    <!---->
                                                                </div>
        
                                                            </section>
        
        
                                                            <div class="sign-up-modal__tertiary-cta-container">
                                                                <div id="teriary-cta-container">
                                                                    <div class="sign-up-modal__direct-apply-on-company-site">
                                                                        You may also apply directly on <a
                                                                            href="https://www.linkedin.com/jobs/view/externalApply/4304443390?url=https%3A%2F%2Fapp%2Edataannotation%2Etech%2Fworker_signup%3Fprojects%3DPROG_SA%26worker_src%3DL%26utm_source%3Dlinkedin%26utm_medium%3Dlisting%26utm_campaign%3Dcoder%26utm_adgroup%3Dweb_developer%26utm_content%3DUnited_States%26jt%3DWeb%2520Developer&urlHash=2uAi&trk=public_jobs_apply-link-offsite_sign-up-modal-sign-up-later"
                                                                            class="sign-up-modal__company_webiste"
                                                                            target="_blank"
                                                                            data-tracking-control-name="public_jobs_apply-link-offsite_sign-up-modal-sign-up-later">company
                                                                            website</a>.
                                                                    </div>
                                                                </div>
                                                            </div>
        
                                                        </form>
        
        
        
        
        
                                                        <div class>
                                                            <button class="modal__outlet " data-tracking-control-name="public_jobs_apply-link-offsite_sign_up_modal_modal_outlet" data-modal="default-outlet" aria-hidden="true" tabindex="-1">
        
                </button>
        
                                                            <div id="challenge-dialog" class="modal challenge-dialog "
                                                                data-outlet="default-outlet">
                                                                <!---->
                                                                <div class="modal__overlay flex items-center bg-color-background-scrim justify-center fixed bottom-0 left-0 right-0 top-0 opacity-0 invisible pointer-events-none z-[1000] transition-[opacity] ease-[cubic-bezier(0.25,0.1,0.25,1.0)] duration-[0.17s]
                    py-4
                    " aria-hidden="true">
                                                                    <section aria-modal="true" role="dialog"
                                                                        aria-labelledby="challenge-dialog-modal-header"
                                                                        tabindex="-1" class="max-h-full modal__wrapper overflow-auto p-0 bg-color-surface max-w-[1128px] min-h-[160px] relative scale-[0.25] shadow-sm shadow-color-border-faint transition-[transform] ease-[cubic-bezier(0.25,0.1,0.25,1.0)] duration-[0.33s] focus:outline-0
                      
                      w-[774px] babybear:w-[360px]
                      
                      rounded-md">
                                                                        <header class="modal__header flex items-center justify-between py-1.5 px-3
                          ">
                                                                            <h2 id="challenge-dialog-modal-header"
                                                                                class="modal__title font-normal leading-open text-color-text text-lg">
                                                                                Security verification</h2>
                                                                            <button class="modal__dismiss modal__dismiss--with-icon btn-tertiary h-[40px] w-[40px] p-0 rounded-full indent-0
                              " aria-label="Dismiss" data-tracking-control-name="public_jobs_apply-link-offsite_sign_up_modal_modal_dismiss" type="button">
                              <icon class="modal__dismiss-icon relative top-[2px]" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/gs508lg3t2o81tq7pmcgn6m2"></icon>
                          </button>
                                                                            <!---->
                                                                        </header>
                                                                        <div class="modal__main w-full">
        
                                                                            <div class="flex">
                                                                                <iframe tabindex="0"
                                                                                    title="Security verification"
                                                                                    class="challenge-dialog__iframe"
                                                                                    src="about:blank" frameborder="0"
                                                                                    scrolling="auto"
                                                                                    allowtransparency="true"></iframe>
                                                                                <div id="focus-capture" tabindex="0"
                                                                                    class="sr-only"></div>
                                                                            </div>
        
                                                                        </div>
        
                                                                        <!---->
                                                                    </section>
                                                                </div>
                                                            </div>
                                                        </div>
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                        <code id="i18n_required_email-or-phone" style="display: none"><!--"Please enter your email address or mobile number."--></code>
                                                        <code id="i18n_tooLong_email-or-phone" style="display: none"><!--"Email or mobile number must be between 3 to 128 characters."--></code>
                                                        <code id="i18n_invalidFormat_email-or-phone" style="display: none"><!--"Please enter a valid email address or mobile number."--></code>
        
        
        
        
        
        
                                                        <code id="i18n_required_password" style="display: none"><!--"Please enter your password."--></code>
                                                        <code id="i18n_tooShort_password" style="display: none"><!--"Password must be 6 characters or more."--></code>
                                                        <code id="i18n_tooLong_password" style="display: none"><!--"Your password cannot exceed a maximum of 200 characters."--></code>
        
        
                                                        <code id="i18n_server_generic_error" style="display: none"><!--"Sorry, something went wrong. Please try again."--></code>
        
        
        
        
        
        
        
        
        
                                                        <code id="i18n_required_first-name" style="display: none"><!--"Please enter your first name."--></code>
                                                        <code id="i18n_tooLong_first-name" style="display: none"><!--"First name can not exceed 50 characters."--></code>
                                                        <code id="i18n_noForbiddenCharacters_first-name" style="display: none"><!--"Please enter a valid first name."--></code>
                                                        <code id="i18n_noConsecutiveDigits_first-name" style="display: none"><!--"Please enter a valid first name."--></code>
                                                        <code id="i18n_noFourConsecutiveDuplicates_first-name" style="display: none"><!--"Please enter a valid first name."--></code>
                                                        <code id="i18n_noLinkedIn_first-name" style="display: none"><!--"Please enter a valid first name."--></code>
                                                        <code id="i18n_noUrl_first-name" style="display: none"><!--"Please enter a valid first name."--></code>
                                                        <code id="i18n_onlyPhonetic_phonetic-first-name" style="display: none"><!--"Please use phonetic characters for your phonetic first name."--></code>
                                                        <code id="i18n_tooLong_phonetic-first-name" style="display: none"><!--"Phonetic first name can not exceed 50 characters."--></code>
                                                        <code id="i18n_noFourConsecutiveDuplicates_phonetic-first-name" style="display: none"><!--"Please enter a valid phonetic first name."--></code>
        
        
        
        
        
        
        
        
        
                                                        <code id="i18n_required_last-name" style="display: none"><!--"Please enter your last name."--></code>
                                                        <code id="i18n_tooLong_last-name" style="display: none"><!--"Last name can not exceed 50 characters."--></code>
                                                        <code id="i18n_noForbiddenCharacters_last-name" style="display: none"><!--"Please enter a valid last name."--></code>
                                                        <code id="i18n_noConsecutiveDigits_last-name" style="display: none"><!--"Please enter a valid last name."--></code>
                                                        <code id="i18n_noFourConsecutiveDuplicates_last-name" style="display: none"><!--"Please enter a valid last name."--></code>
                                                        <code id="i18n_noLinkedIn_last-name" style="display: none"><!--"Please enter a valid last name."--></code>
                                                        <code id="i18n_noUrl_last-name" style="display: none"><!--"Please enter a valid last name."--></code>
                                                        <code id="i18n_onlyPhonetic_phonetic-last-name" style="display: none"><!--"Please use phonetic characters for your phonetic last name."--></code>
                                                        <code id="i18n_tooLong_phonetic-last-name" style="display: none"><!--"Phonetic last name can not exceed 50 characters."--></code>
                                                        <code id="i18n_noFourConsecutiveDuplicates_phonetic-last-name" style="display: none"><!--"Please enter a valid phonetic last name."--></code>
        
        
        
        
        
        
                                                        <code id="i18n_onlyChinese_real-name" style="display: none"><!--"Please use only Chinese characters for real name."--></code>
                                                        <code id="i18n_tooLong_real-name" style="display: none"><!--"Real name should be 2-4 characters long."--></code>
                                                        <code id="i18n_tooShort_real-name" style="display: none"><!--"Real name should be 2-4 characters long."--></code>
                                                        <code id="i18n_required_real-name" style="display: none"><!--"Please enter your real name."--></code>
        
        
        
                                                        <code id="i18n_required_koreaConsentData" style="display: none"><!--"To proceed, you must confirm you understand and consent to the items above by checking each box."--></code>
                                                        <code id="i18n_required_koreaConsentShare" style="display: none"><!--"To proceed, you must confirm you understand and consent to the items above by checking each box."--></code>
        
        
                                                        <!---->
                                                        <!---->
                                                        <!---->
                                                    </div>
        
                                                </div>
        
                                                <footer
                                                    class="modal__footer flex justify-end py-1.5 px-3 border-t-1 border-solid border-color-border-faint">
        
                                                    <a class="sign-up-modal__footer"
                                                        href="https://www.linkedin.com/login?emailAddress=&amp;fromSignIn=&amp;fromSignIn=true&amp;session_redirect=https%3A%2F%2Fwww.linkedin.com%2Fjobs%2Fview%2Fweb-developer-at-dataannotation-4304443390&amp;trk=public_jobs_apply-link-offsite"
                                                        data-tracking-control-name="public_jobs_apply-link-offsite_sign-up-modal-sign-in">
                                                        Already on LinkedIn? Sign in
                                                    </a>
        
                                                </footer>
                                            </section>
                                        </div>
                                    </div>
                                </div>
        
        
        
        
                            </div>
                        </section>
        
        
        
        
        
        
                        <section class="top-card-layout container-lined overflow-hidden babybear:rounded-[0px]">
        
        
        
                            <div class="top-card-layout__card relative p-2 papabear:p-details-container-padding">
        
        
                                <a href="https://www.linkedin.com/company/dataannotationtech?trk=public_jobs_topcard_logo"
                                    target="_self" data-tracking-control-name="public_jobs_topcard_logo"
                                    data-tracking-will-navigate>
        
        
                                    <img class="artdeco-entity-image artdeco-entity-image--square-5
                  " data-delayed-url="https://media.licdn.com/dms/image/v2/D560BAQGKqLvQGwC3zg/company-logo_100_100/B56ZfRMtH6HUAU-/0/1751561458436/dataannotationtech_logo?e=2147483647&amp;v=beta&amp;t=tW1D6LXbvVVnNgn7S9LDHUSmbWTU7JaGEjyBOihkbSg" data-ghost-classes="artdeco-entity-image--ghost" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/aajlclc14rr2scznz5qm2rj9u" alt="DataAnnotation">
        
        
              </a>
        
        
        
                                    <div class="top-card-layout__entity-info-container flex flex-wrap papabear:flex-nowrap">
                                        <div
                                            class="top-card-layout__entity-info flex-grow flex-shrink-0 basis-0 babybear:flex-none babybear:w-full babybear:flex-none babybear:w-full">
        
                                            <h1
                                                class="top-card-layout__title font-sans text-lg papabear:text-xl font-bold leading-open text-color-text mb-0 topcard__title">
                                                Web Developer</h1>
        
                                            <!---->
                                            <!---->
                                            <h4
                                                class="top-card-layout__second-subline font-sans text-sm leading-open text-color-text-low-emphasis mt-0.5">
        
                                                <div class="topcard__flavor-row">
                                                    <span class="topcard__flavor">
                      <a class="topcard__org-name-link topcard__flavor--black-link" data-tracking-control-name="public_jobs_topcard-org-name" data-tracking-will-navigate href="https://www.linkedin.com/company/dataannotationtech?trk=public_jobs_topcard-org-name" rel="noopener" target="_blank">
                        DataAnnotation
                      </a>
                  </span>
                                                    <span class="topcard__flavor topcard__flavor--bullet">
                      Arizona, United States
                    </span>
                                                </div>
                                                <div class="topcard__flavor-row">
        
                                                    <span class="posted-time-ago__text topcard__flavor--metadata">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              5 days ago
          
                </span>
        
        
        
        
        
        
                                                    <span class="num-applicants__caption topcard__flavor--metadata topcard__flavor--bullet">
                  32 applicants
                </span>
        
                                                </div>
        
        
        
        
        
        
                                                <a href="https://www.linkedin.com/login?session_redirect=https%3A%2F%2Fwww%2Elinkedin%2Ecom%2Fsearch%2Fresults%2Fpeople%2F%3FfacetCurrentCompany%3D96139831%26title%3DWeb%2BDeveloper&amp;emailAddress=&amp;fromSignIn=&amp;trk=public_jobs_see-who-was-hired_people-search-link_face-pile-cta"
                                                    target="_self" data-tracking-control-name="full-link"
                                                    data-tracking-will-navigate
                                                    class="face-pile flex !no-underline see-who-was-hired">
        
                                                    <div
                                                        class="face-pile__images-container self-start flex-shrink-0 mr-1 leading-[1]">
        
                                                        <img class="inline-block relative
                  rounded-[50%]
                  w-4 h-4
                   face-pile__image border-1 border-solid border-color-transparent -ml-2 first:ml-0" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/a2wlk3z1s5pffht0cyhsdg2bs" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/9c8pery4andzj6ohjkjp54ma2" alt>
        
        
                                                        <img class="inline-block relative
                  rounded-[50%]
                  w-4 h-4
                   face-pile__image border-1 border-solid border-color-transparent -ml-2 first:ml-0" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/ep18cz0zbog1k61nu8kk2kwmr" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/9c8pery4andzj6ohjkjp54ma2" alt>
        
        
                                                        <img class="inline-block relative
                  rounded-[50%]
                  w-4 h-4
                   face-pile__image border-1 border-solid border-color-transparent -ml-2 first:ml-0" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/8w44rdi2q9j581bh0jvajry6x" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/9c8pery4andzj6ohjkjp54ma2" alt>
        
              </div>
                                                        <p class="face-pile__text self-center font-sans text-sm
                    link-styled hover:underline">
                                                            See who DataAnnotation has hired for this role
                                                        </p>
        
                                                </a>
        
        
        
        
                                                <!---->
                                            </h4>
        
                                            <div
                                                class="top-card-layout__cta-container flex flex-wrap mt-0.5 papabear:mt-0 ml-[-12px]">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                <code id="applyUrl" style="display: none"><!--"https://www.linkedin.com/jobs/view/externalApply/4304443390?url=https%3A%2F%2Fapp%2Edataannotation%2Etech%2Fworker_signup%3Fprojects%3DPROG_SA%26worker_src%3DL%26utm_source%3Dlinkedin%26utm_medium%3Dlisting%26utm_campaign%3Dcoder%26utm_adgroup%3Dweb_developer%26utm_content%3DUnited_States%26jt%3DWeb%2520Developer&urlHash=2uAi"--></code>
                                                <button class="sign-up-modal__outlet top-card-layout__cta mt-2 ml-1.5 h-auto babybear:flex-auto top-card-layout__cta--primary btn-md btn-primary" data-modal="sign-up-modal-outlet" data-impression-id="public_jobs_apply-link-offsite_sign-up-modal" data-tracking-control-name="public_jobs_apply-link-offsite_sign-up-modal">
              Apply
              <icon data-svg-class-name="apply-button__offsite-apply-icon-svg" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/23svd9ojlfrax9l62f8xc1zi6"></icon>
            </button>
        
        
        
                                                <div class>
                                                    <!---->
                                                    <div id="sign-up-modal" class="modal sign-up-modal "
                                                        data-outlet="sign-up-modal-outlet">
                                                        <!---->
                                                        <div class="modal__overlay flex items-center bg-color-background-scrim justify-center fixed bottom-0 left-0 right-0 top-0 opacity-0 invisible pointer-events-none z-[1000] transition-[opacity] ease-[cubic-bezier(0.25,0.1,0.25,1.0)] duration-[0.17s]
                    py-4
                    " aria-hidden="true">
                                                            <section aria-modal="true" role="dialog"
                                                                aria-labelledby="sign-up-modal-modal-header" tabindex="-1"
                                                                class="max-h-full modal__wrapper overflow-auto p-0 bg-color-surface max-w-[1128px] min-h-[160px] relative scale-[0.25] shadow-sm shadow-color-border-faint transition-[transform] ease-[cubic-bezier(0.25,0.1,0.25,1.0)] duration-[0.33s] focus:outline-0
                       modal__wrapper--with-footer flex flex-col
                      w-[552px] babybear:w-[360px]
                      
                      rounded-md">
                                                                <header class="modal__header flex items-center justify-between py-1.5 px-3
                          ">
                                                                    <h2 id="sign-up-modal-modal-header"
                                                                        class="modal__title font-normal leading-open text-color-text text-lg">
                                                                    </h2>
                                                                    <button class="modal__dismiss modal__dismiss--with-icon btn-tertiary h-[40px] w-[40px] p-0 rounded-full indent-0
                              " aria-label="Dismiss" data-tracking-control-name="public_jobs_apply-link-offsite_sign-up-modal_modal_dismiss" type="button">
                              <icon class="modal__dismiss-icon relative top-[2px]" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/gs508lg3t2o81tq7pmcgn6m2"></icon>
                          </button>
                                                                    <!---->
                                                                </header>
                                                                <div class="modal__main w-full flex-1">
        
        
                                                                    <div class="loader loader--absolute">
                                                                        <div class="loader__container mb-2 overflow-hidden">
                                                                            <icon
                                                                                class="loader__icon inline-block loader__icon--muted text-color-icon-active"
                                                                                data-delayed-url="https://static.licdn.com/aero-v1/sc/h/ddi43qwelxeqjxdd45pe3fvs1"
                                                                                data-svg-class-name="loader__icon-svg--small fill-currentColor h-[30px] min-h-[30px] w-[30px] min-w-[30px]">
                                                                            </icon>
                                                                        </div>
                                                                    </div>
        
                                                                    <code id="registrationUrl" style="display: none"><!--"https://www.linkedin.com/signup/api/cors/createAccount?trk=public_jobs_apply-link-offsite_sign_up_modal"--></code>
                                                                    <code id="i18nBtnTextAgree" style="display: none"><!--"Agree & Join"--></code>
                                                                    <code id="i18nBtnTextContinue" style="display: none"><!--"Continue"--></code>
                                                                    <code id="redirectOnModalClose" style="display: none"><!--false--></code>
                                                                    <div class="sign-up-modal__body">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                                        <code id="dust-var-fpLixTreatment" style="display: none"><!--""--></code>
                                                                        <code id="dust-var-pemDegradationTrackingTreatment" style="display: none"><!--""--></code>
                                                                        <code id="dust-var-isMobile" style="display: none"><!--false--></code>
        
                                                                        <code id="dust-var-isSplitJoinForm" style="display: none"><!--true--></code>
                                                                        <code id="i18n_continue" style="display: none"><!--"Continue"--></code>
        
                                                                        <code id="dust-var-cancelOnboardingRedirect" style="display: none"><!--false--></code>
                                                                        <code id="dust-var-postOnboardingRedirectUrl" style="display: none"><!--"https://www.linkedin.com/jobs/view/web-developer-at-dataannotation-4304443390"--></code>
                                                                        <code id="dust-var-source" style="display: none"><!--""--></code>
        
                                                                        <code id="dust-var-isInlineError" style="display: none"><!--false--></code>
        
                                                                        <code id="dust-var-hasShowPassword" style="display: none"><!--false--></code>
        
                                                                        <code id="dust-var-invitationId" style="display: none"><!--""--></code>
                                                                        <code id="dust-var-sharedKey" style="display: none"><!--""--></code>
        
                                                                        <code id="dust-var-sendConfirmationEmail" style="display: none"><!--true--></code>
        
                                                                        <code id="dust-var-isInstantThirdPartyBtnEnabled" style="display: none"><!--"true"--></code>
        
                                                                        <code id="dust-var-hasMultipleSocialJoin" style="display: none"><!--false--></code>
        
                                                                        <code id="dust-var-isTimeStoneIntegrationEnabled" style="display: none"><!--false--></code>
        
                                                                        <code id="dust-var-useGoogleGSI" style="display: none"><!--"true"--></code>
                                                                        <code id="dust-var-loginCsrfParam" style="display: none"><!--"bacd1dd4-3ebe-42a1-8cc3-6bc18ca70c81"--></code>
                                                                        <code id="dust-var-shouldShowKoreaConsent" style="display: none"><!--false--></code>
        
                                                                        <code id="dust-var-apfcDf" style="display: none"><!--""--></code>
                                                                        <code id="apfcDfPK" style="display: none"><!--""--></code>
                                                                        <code id="apfcDfPKV" style="display: none"><!---1--></code>
        
                                                                        <code id="shouldSignInOnDuplicateAccount" style="display: none"><!--false--></code>
                                                                        <code id="signInOnDuplicateAccountUrl" style="display: none"><!--"/checkpoint/lg/login-submit"--></code>
        
                                                                        <code id="trackingPrefix" style="display: none"><!--"public_jobs_apply-link-offsite_sign_up_modal"--></code>
        
                                                                        <!---->
                                                                        <code id="dust-var-shouldShowPasswordFieldOnEmailPhoneInput" style="display: none"><!--false--></code>
                                                                        <code id="isCorpNetwork" style="display: none"><!--"false"--></code>
                                                                        <code id="dust-var-nameInferenceTreatment" style="display: none"><!--"control"--></code>
                                                                        <code id="dust-var-isCaptchaChallengePrefetchEnabled" style="display: none"><!--false--></code>
                                                                        <code id="dust-var-shouldIgnoreGoogleOneTapInstanceError" style="display: none"><!--false--></code>
        
                                                                        <form class="join-form"
                                                                            action="/signup/api/cors/createAccount"
                                                                            method="post">
        
                                                                            <h4 class="sign-up-modal__header">
                                                                                <strong>Join or sign in to find your next job</strong>
                                                                            </h4>
                                                                            <p class="sign-up-modal__sub-header">Join to apply
                                                                                for the <strong>Web Developer</strong> role at
                                                                                <strong>DataAnnotation</strong></p>
        
        
                                                                            <div class="profile-card hidden">
                                                                                <div class="profile-card__content">
                                                                                    <img class="profile-card__photo" alt="Profile photo">
                                                                                    <button class="profile-card__edit-icon" aria-label="Edit profile photo" data-tracking-control-name="public_jobs_apply-link-offsite_sign_up_modal_join-form-profile-card-edit-photo" title="Edit profile photo" type="button">
                        <icon data-delayed-url="https://static.licdn.com/aero-v1/sc/h/5oas73nreunfgygkpe5iwmgrs"></icon>
                      </button>
                                                                                    <div class="profile-card__info">
                                                                                        <h3 class="profile-card__info-name">
                                                                                        </h3>
                                                                                        <p class="profile-card__info-email"></p>
                                                                                    </div>
                                                                                    <button class="profile-card__not-you" data-tracking-control-name="public_jobs_apply-link-offsite_sign_up_modal_join-form-profile-card-not-you" type="button">
                              Not you?
                      </button>
                                                                                </div>
                                                                                <div
                                                                                    class="profile-card__edit-photo-modal hidden">
                                                                                    <div
                                                                                        class="profile-card__edit-photo-content">
                                                                                        <div
                                                                                            class="profile-card__edit-photo-remove">
                                                                                            <button class="profile-card__edit-photo-text" data-tracking-control-name="public_jobs_apply-link-offsite_sign_up_modal_join-form-profile-card-remove-photo" type="button">
                            Remove photo
                          </button>
                                                                                        </div>
                                                                                        <div
                                                                                            class="profile-card__edit-photo-cancel">
                                                                                            <button aria-label="Cancel" class="profile-card__edit-photo-cancel-icon" data-tracking-control-name="public_jobs_apply-link-offsite_sign_up_modal_join-form-profile-card-edit-photo-cancel" title="Cancel" type="button">
                            <icon data-delayed-url="https://static.licdn.com/aero-v1/sc/h/gs508lg3t2o81tq7pmcgn6m2"></icon>
                          </button>
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
                                                                            </div>
        
                                                                            <!---->
        
                                                                            <div class="alert hidden" role="alert"
                                                                                tabindex="-1">
                                                                                <div class="wrapper">
                                                                                    <p class="alert-content">
        
                                                                                    </p>
                                                                                </div>
                                                                            </div>
        
        
                                                                            <section
                                                                                class="join-form__form-body  join-form__form-body--gsi">
                                                                                <!---->
                                                                                <div
                                                                                    class="join-form__form-input-container join-form__form-input-container--is-hidden join-form__form-input-container--is-last-section">
        
        
        
        
        
        
        
        
        
        
                                                                                    <div class="input ">
        
                                                                                        <!---->
                                                                                        <input class="input__input" autocomplete="on" data-tracking-control-name="public_jobs_apply-link-offsite_sign_up_modal_join-form-name_first-name" required id="first-name" name="first-name" placeholder=" " type="text">
                                                                                        <!---->
                                                                                        <label class="input__label " for="first-name">First name</label>
        
        
                                                                                    </div>
        
        
                                                                                    <div class="input ">
        
                                                                                        <!---->
                                                                                        <input class="input__input" autocomplete="on" data-tracking-control-name="public_jobs_apply-link-offsite_sign_up_modal_join-form-name_last-name" required id="last-name" name="last-name" placeholder=" " type="text">
                                                                                        <!---->
                                                                                        <label class="input__label " for="last-name">Last name</label>
        
        
                                                                                    </div>
        
        
                                                                                </div>
        
                                                                                <div class="join-form__form-input-container ">
        
                                                                                    <div class="input ">
        
                                                                                        <!---->
                                                                                        <input class="input__input" data-tracking-control-name="public_jobs_apply-link-offsite_sign_up_modal_join-form-email-or-phone_email-or-phone" required id="email-or-phone" name="email-or-phone" placeholder=" ">
                                                                                        <datalist id="email-domains"></datalist>
                                                                                        <label class="input__label " for="email-or-phone">Email</label>
        
        
                                                                                    </div>
        
        
        
        
        
        
        
        
        
                                                                                    <code id="i18n_hide_password_aria_label" style="display: none"><!--"Hide your LinkedIn password"--></code>
                                                                                    <code id="i18n_show_password_aria_label" style="display: none"><!--"Show your LinkedIn password"--></code>
        
        
                                                                                    <div class="input ">
        
                                                                                        <!---->
                                                                                        <input class="input__input" autocomplete="new-password" data-tracking-control-name="public_jobs_apply-link-offsite_sign_up_modal_join-form-password_password" required id="password" name="password" placeholder=" " type="password">
                                                                                        <!---->
                                                                                        <label class="input__label " for="password">Password (6+ characters)</label>
        
        
                                                                                    </div>
        
        
        
                                                                                    <!---->
                                                                                </div>
        
        
        
        
        
        
        
                                                                                <!---->
        
        
                                                                                <div class="pt-4"
                                                                                    id="join-form__legal-agreement-padding">
                                                                                </div>
                                                                                <div class="join-form__form-body-agreement join-form__form-body-agreement--is-hidden"
                                                                                    id="join-form__step_2_agreement">
                                                                                    By clicking Agree & Join, you agree to the
                                                                                    LinkedIn <a
                                                                                        href="https://www.linkedin.com/legal/user-agreement?trk=public_jobs_apply-link-offsite_join-form-user-agreement"
                                                                                        class="join-form__form-body-agreement-item-link"
                                                                                        target="_blank"
                                                                                        data-tracking-will-navigate="true"
                                                                                        data-tracking-control-name="public_jobs_apply-link-offsite_join-form-user-agreement">User
                                                                                        Agreement</a>, <a
                                                                                        href="https://www.linkedin.com/legal/privacy-policy?trk=public_jobs_apply-link-offsite_join-form-privacy-policy"
                                                                                        class="join-form__form-body-agreement-item-link"
                                                                                        target="_blank"
                                                                                        data-tracking-will-navigate="true"
                                                                                        data-tracking-control-name="public_jobs_apply-link-offsite_join-form-privacy-policy">Privacy
                                                                                        Policy</a> and <a
                                                                                        href="https://www.linkedin.com/legal/cookie-policy?trk=public_jobs_apply-link-offsite_join-form-cookie-policy"
                                                                                        class="join-form__form-body-agreement-item-link"
                                                                                        target="_blank"
                                                                                        data-tracking-will-navigate="true"
                                                                                        data-tracking-control-name="public_jobs_apply-link-offsite_join-form-cookie-policy">Cookie
                                                                                        Policy</a>.
                                                                                </div>
        
        
        
        
        
                                                                                <button id="join-form-submit-continue" class="join-form__join-btn join-form__form-body-submit-button" value="Continue" data-tracking-litms data-tracking-control-name="jobs-guest-frontend_join-form-submit" type="submit">
                        Continue
                      </button>
                                                                                <button id="join-form-submit-agree" class="join-form__join-btn join-form__form-body-submit-button sign-up-modal__elt-is-hidden" value="Agree &amp; Join" data-tracking-litms data-tracking-control-name="jobs-guest-frontend_join-form-submit" type="submit">
                        Agree & Join
                      </button>
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                                                <code id="dust-var-callbackUrl" style="display: none"><!--""--></code>
                                                                                <code id="dust-var-authUrl" style="display: none"><!--""--></code>
                                                                                <code id="dust-var-isSmartLockEnabled" style="display: none"><!--"false"--></code>
                                                                                <code id="dust-var-useStandaloneLibrary" style="display: none"><!--"true"--></code>
                                                                                <code id="dust-var-joinBtnProvider" style="display: none"><!--"GOOGLE"--></code>
        
                                                                                <code id="i18n_third_party_join_error-message-facebook" style="display: none"><!--"Sorry, we were unable to pull in your Facebook information. Please try again."--></code>
                                                                                <code id="i18n_third_party_join_error-message-google" style="display: none"><!--"Sorry, we were unable to pull in your Google information. Please try again."--></code>
                                                                                <code id="i18n_third_party_join_error-message-wechat" style="display: none"><!--"Sorry, we were unable to pull in your Wechat information. Please try again."--></code>
        
                                                                                <div class="third-party-join__container ">
                                                                                    <div class="third-party-join__reg-option">
                                                                                        <span class="third-party-join__line-wrapper">
                      <span class="third-party-join__line"></span>
                                                                                        </span>
                                                                                        <span class="third-party-join__content">
                      <span class="third-party-join__or-span">or</span>
                                                                                        </span>
                                                                                    </div>
                                                                                    <!---->
                                                                                    <div class="third-party-join__gsi-btn-container"
                                                                                        data-lib-src-path="https://static.licdn.com/aero-v1/sc/h/29rdkxlvag0d3cpj96fiilbju">
                                                                                    </div>
        
                                                                                    <!---->
                                                                                    <!---->
                                                                                    <!---->
                                                                                </div>
        
                                                                            </section>
        
        
                                                                            <div class="sign-up-modal__tertiary-cta-container">
                                                                                <div id="teriary-cta-container">
                                                                                    <div
                                                                                        class="sign-up-modal__direct-apply-on-company-site">
                                                                                        You may also apply directly on <a
                                                                                            href="https://www.linkedin.com/jobs/view/externalApply/4304443390?url=https%3A%2F%2Fapp%2Edataannotation%2Etech%2Fworker_signup%3Fprojects%3DPROG_SA%26worker_src%3DL%26utm_source%3Dlinkedin%26utm_medium%3Dlisting%26utm_campaign%3Dcoder%26utm_adgroup%3Dweb_developer%26utm_content%3DUnited_States%26jt%3DWeb%2520Developer&urlHash=2uAi&trk=public_jobs_apply-link-offsite_sign-up-modal-sign-up-later"
                                                                                            class="sign-up-modal__company_webiste"
                                                                                            target="_blank"
                                                                                            data-tracking-control-name="public_jobs_apply-link-offsite_sign-up-modal-sign-up-later">company
                                                                                            website</a>.
                                                                                    </div>
                                                                                </div>
                                                                            </div>
        
                                                                        </form>
        
        
        
        
        
                                                                        <div class>
                                                                            <button class="modal__outlet " data-tracking-control-name="public_jobs_apply-link-offsite_sign_up_modal_modal_outlet" data-modal="default-outlet" aria-hidden="true" tabindex="-1">
        
                </button>
        
                                                                            <div id="challenge-dialog"
                                                                                class="modal challenge-dialog "
                                                                                data-outlet="default-outlet">
                                                                                <!---->
                                                                                <div class="modal__overlay flex items-center bg-color-background-scrim justify-center fixed bottom-0 left-0 right-0 top-0 opacity-0 invisible pointer-events-none z-[1000] transition-[opacity] ease-[cubic-bezier(0.25,0.1,0.25,1.0)] duration-[0.17s]
                    py-4
                    " aria-hidden="true">
                                                                                    <section aria-modal="true" role="dialog"
                                                                                        aria-labelledby="challenge-dialog-modal-header"
                                                                                        tabindex="-1" class="max-h-full modal__wrapper overflow-auto p-0 bg-color-surface max-w-[1128px] min-h-[160px] relative scale-[0.25] shadow-sm shadow-color-border-faint transition-[transform] ease-[cubic-bezier(0.25,0.1,0.25,1.0)] duration-[0.33s] focus:outline-0
                      
                      w-[774px] babybear:w-[360px]
                      
                      rounded-md">
                                                                                        <header class="modal__header flex items-center justify-between py-1.5 px-3
                          ">
                                                                                            <h2 id="challenge-dialog-modal-header"
                                                                                                class="modal__title font-normal leading-open text-color-text text-lg">
                                                                                                Security verification</h2>
                                                                                            <button class="modal__dismiss modal__dismiss--with-icon btn-tertiary h-[40px] w-[40px] p-0 rounded-full indent-0
                              " aria-label="Dismiss" data-tracking-control-name="public_jobs_apply-link-offsite_sign_up_modal_modal_dismiss" type="button">
                              <icon class="modal__dismiss-icon relative top-[2px]" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/gs508lg3t2o81tq7pmcgn6m2"></icon>
                          </button>
                                                                                            <!---->
                                                                                        </header>
                                                                                        <div class="modal__main w-full">
        
                                                                                            <div class="flex">
                                                                                                <iframe tabindex="0"
                                                                                                    title="Security verification"
                                                                                                    class="challenge-dialog__iframe"
                                                                                                    src="about:blank"
                                                                                                    frameborder="0"
                                                                                                    scrolling="auto"
                                                                                                    allowtransparency="true"></iframe>
                                                                                                <div id="focus-capture"
                                                                                                    tabindex="0"
                                                                                                    class="sr-only"></div>
                                                                                            </div>
        
                                                                                        </div>
        
                                                                                        <!---->
                                                                                    </section>
                                                                                </div>
                                                                            </div>
                                                                        </div>
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                                        <code id="i18n_required_email-or-phone" style="display: none"><!--"Please enter your email address or mobile number."--></code>
                                                                        <code id="i18n_tooLong_email-or-phone" style="display: none"><!--"Email or mobile number must be between 3 to 128 characters."--></code>
                                                                        <code id="i18n_invalidFormat_email-or-phone" style="display: none"><!--"Please enter a valid email address or mobile number."--></code>
        
        
        
        
        
        
                                                                        <code id="i18n_required_password" style="display: none"><!--"Please enter your password."--></code>
                                                                        <code id="i18n_tooShort_password" style="display: none"><!--"Password must be 6 characters or more."--></code>
                                                                        <code id="i18n_tooLong_password" style="display: none"><!--"Your password cannot exceed a maximum of 200 characters."--></code>
        
        
                                                                        <code id="i18n_server_generic_error" style="display: none"><!--"Sorry, something went wrong. Please try again."--></code>
        
        
        
        
        
        
        
        
        
                                                                        <code id="i18n_required_first-name" style="display: none"><!--"Please enter your first name."--></code>
                                                                        <code id="i18n_tooLong_first-name" style="display: none"><!--"First name can not exceed 50 characters."--></code>
                                                                        <code id="i18n_noForbiddenCharacters_first-name" style="display: none"><!--"Please enter a valid first name."--></code>
                                                                        <code id="i18n_noConsecutiveDigits_first-name" style="display: none"><!--"Please enter a valid first name."--></code>
                                                                        <code id="i18n_noFourConsecutiveDuplicates_first-name" style="display: none"><!--"Please enter a valid first name."--></code>
                                                                        <code id="i18n_noLinkedIn_first-name" style="display: none"><!--"Please enter a valid first name."--></code>
                                                                        <code id="i18n_noUrl_first-name" style="display: none"><!--"Please enter a valid first name."--></code>
                                                                        <code id="i18n_onlyPhonetic_phonetic-first-name" style="display: none"><!--"Please use phonetic characters for your phonetic first name."--></code>
                                                                        <code id="i18n_tooLong_phonetic-first-name" style="display: none"><!--"Phonetic first name can not exceed 50 characters."--></code>
                                                                        <code id="i18n_noFourConsecutiveDuplicates_phonetic-first-name" style="display: none"><!--"Please enter a valid phonetic first name."--></code>
        
        
        
        
        
        
        
        
        
                                                                        <code id="i18n_required_last-name" style="display: none"><!--"Please enter your last name."--></code>
                                                                        <code id="i18n_tooLong_last-name" style="display: none"><!--"Last name can not exceed 50 characters."--></code>
                                                                        <code id="i18n_noForbiddenCharacters_last-name" style="display: none"><!--"Please enter a valid last name."--></code>
                                                                        <code id="i18n_noConsecutiveDigits_last-name" style="display: none"><!--"Please enter a valid last name."--></code>
                                                                        <code id="i18n_noFourConsecutiveDuplicates_last-name" style="display: none"><!--"Please enter a valid last name."--></code>
                                                                        <code id="i18n_noLinkedIn_last-name" style="display: none"><!--"Please enter a valid last name."--></code>
                                                                        <code id="i18n_noUrl_last-name" style="display: none"><!--"Please enter a valid last name."--></code>
                                                                        <code id="i18n_onlyPhonetic_phonetic-last-name" style="display: none"><!--"Please use phonetic characters for your phonetic last name."--></code>
                                                                        <code id="i18n_tooLong_phonetic-last-name" style="display: none"><!--"Phonetic last name can not exceed 50 characters."--></code>
                                                                        <code id="i18n_noFourConsecutiveDuplicates_phonetic-last-name" style="display: none"><!--"Please enter a valid phonetic last name."--></code>
        
        
        
        
        
        
                                                                        <code id="i18n_onlyChinese_real-name" style="display: none"><!--"Please use only Chinese characters for real name."--></code>
                                                                        <code id="i18n_tooLong_real-name" style="display: none"><!--"Real name should be 2-4 characters long."--></code>
                                                                        <code id="i18n_tooShort_real-name" style="display: none"><!--"Real name should be 2-4 characters long."--></code>
                                                                        <code id="i18n_required_real-name" style="display: none"><!--"Please enter your real name."--></code>
        
        
        
                                                                        <code id="i18n_required_koreaConsentData" style="display: none"><!--"To proceed, you must confirm you understand and consent to the items above by checking each box."--></code>
                                                                        <code id="i18n_required_koreaConsentShare" style="display: none"><!--"To proceed, you must confirm you understand and consent to the items above by checking each box."--></code>
        
        
                                                                        <!---->
                                                                        <!---->
                                                                        <!---->
                                                                    </div>
        
                                                                </div>
        
                                                                <footer
                                                                    class="modal__footer flex justify-end py-1.5 px-3 border-t-1 border-solid border-color-border-faint">
        
                                                                    <a class="sign-up-modal__footer"
                                                                        href="https://www.linkedin.com/login?emailAddress=&amp;fromSignIn=&amp;fromSignIn=true&amp;session_redirect=https%3A%2F%2Fwww.linkedin.com%2Fjobs%2Fview%2Fweb-developer-at-dataannotation-4304443390&amp;trk=public_jobs_apply-link-offsite"
                                                                        data-tracking-control-name="public_jobs_apply-link-offsite_sign-up-modal-sign-in">
                                                                        Already on LinkedIn? Sign in
                                                                    </a>
        
                                                                </footer>
                                                            </section>
                                                        </div>
                                                    </div>
                                                </div>
        
        
        
        
        
        
                                                <a class="top-card-layout__cta mt-2 ml-1.5 h-auto babybear:flex-auto top-card-layout__cta--secondary btn-md btn-secondary"
                                                    href="https://www.linkedin.com/login?emailAddress=&amp;fromSignIn=&amp;session_redirect=https%3A%2F%2Fwww.linkedin.com%2Fjobs%2Fview%2Fweb-developer-at-dataannotation-4304443390&amp;trk=public_jobs"
                                                    data-impression-id="public_jobs_topcard-save-job"
                                                    data-tracking-control-name="public_jobs_topcard-save-job"
                                                    data-tracking-will-navigate data-test-redirect-save-to-login>
                                                    Save
                                                </a>
        
                                            </div>
                                        </div>
        
                                        <!---->
                                    </div>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                    <div
                                        class="ellipsis-menu absolute right-0 top-0 top-card-layout__ellipsis-menu mr-1 papabear:mt-0.5 papabear:mr-2">
        
        
        
        
                                        <div class="collapsible-dropdown flex items-center relative hyphens-auto">
        
                                            <button class="ellipsis-menu__trigger
                        collapsible-dropdown__button btn-md btn-tertiary cursor-pointer
                        !py-[6px] !px-1 flex items-center rounded-[50%]
                        
                        " aria-expanded="false" aria-label="Open menu" data-tracking-control-name="public_jobs_ellipsis-menu-trigger" tabindex="0">
                      <icon class="ellipsis-menu__trigger-icon m-0 p-0 centered-icon" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/671xosfpvk4c0kqtyl87hashi"></icon>
                    </button>
        
        
                                            <ul class="collapsible-dropdown__list hidden container-raised absolute w-auto overflow-y-auto flex-col items-stretch z-[9999] bottom-auto top-[100%]"
                                                role="menu" tabindex="-1">
        
        
        
                                                <li class="ellipsis-menu__item border-t-1 border-solid border-color-border-low-emphasis first-of-type:border-none flex"
                                                    role="presentation">
        
        
        
        
        
        
        
        
        
                                                    <a href="/uas/login?fromSignIn=true&amp;session_redirect=https%3A%2F%2Fwww.linkedin.com%2Fjobs%2Fview%2Fweb-developer-at-dataannotation-4304443390&amp;trk=public_jobs_ellipsis-menu-semaphore-sign-in-redirect&amp;guestReportContentType=JOB&amp;_f=guest-reporting"
                                                        data-tracking-control-name="public_jobs_ellipsis-menu-semaphore-sign-in-redirect"
                                                        data-tracking-will-navigate data-item-type="semaphore"
                                                        data-semaphore-content-type="JOB"
                                                        data-semaphore-content-urn="urn:li:jobPosting:4304443390"
                                                        data-semaphore-tracking-prefix="public_jobs_ellipsis-menu-semaphore"
                                                        data-is-logged-in="false" data-modal="semaphore__toggle"
                                                        class="semaphore__toggle visited:text-color-text-secondary ellipsis-menu__semaphore ellipsis-menu__item-button flex items-center w-full p-1 cursor-pointer font-sans text-sm font-bold link-styled focus:link-styled link:no-underline active:bg-color-background-container-tint focus:bg-color-background-container-tint hover:bg-color-background-container-tint outline-offset-[-2px]"
                                                        role="menuitem">
                                                        <!---->
                                                        <icon
                                                            class="ellipsis-menu__item-icon text-color-text h-[24px] w-[24px] mr-1"
                                                            data-delayed-url="https://static.licdn.com/aero-v1/sc/h/iq0x9q37wj214o129ai1yjut">
                                                        </icon>
                                                        Report this job
        
                                                    </a>
        
                                                    <!---->
                                                </li>
                                                <!---->
                                            </ul>
        
                                            <!---->
                                        </div>
        
        
                                    </div>
        
        
                                    <div class="top-card-layout__footer mt-2">
        
        
        
        
        
        
        
        
        
        
        
                                        <section class="job-assessment pt-2">
                                            <icon
                                                data-delayed-url="https://static.licdn.com/aero-v1/sc/h/95tg5w0vm5p3y4v21sgp2bkh5">
                                            </icon>
                                            <h3 class="text-lg font-bold py-1">Use AI to assess how you fit</h3>
                                            <p class="text-body-small">Get AI-powered advice on this job and more exclusive
                                                features.</p>
                                            <div class="flex flex-wrap space-x-1">
                                                <button data-modal="public_jobs_ai_button_contextual_sign_in_info_modal" class="container-lined rounded-[100px] p-2 mt-2 cursor-pointer" aria-label="AI powered advice">
                            <icon class="block w-2 h-2 text-premium-color-inbug" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/1qowy8kvnj5rb38q87xcf1oll"></icon>
                        </button>
                                                <button data-modal="public_jobs_ai_button_fit_contextual_sign_in_info_modal" class="flex p-[11px] px-[12px] items-center gap-1 mt-2 cursor-pointer assessment__ai-button-container">
                            <icon class="block w-2 h-2 text-premium-color-inbug" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/1qowy8kvnj5rb38q87xcf1oll"></icon>
                            <span>Am I a good fit for this job?</span>
                        </button>
                                                <button data-modal="public_jobs_ai_button_resume_contextual_sign_in_info_modal" class="flex p-[11px] px-[12px] items-center gap-1 mt-2 cursor-pointer assessment__ai-button-container">
                            <icon class="block w-2 h-2 text-premium-color-inbug" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/1qowy8kvnj5rb38q87xcf1oll"></icon>
                            <span>Tailor my resume</span>
                        </button>
                                            </div>
        
        
        
        
        
        
        
        
        
                                            <div class="contextual-sign-in-modal"
                                                data-impression-id="public_jobs_ai_button_cta_contextual-sign-in-modal">
                                                <!---->
        
        
        
                                                <div class>
                                                    <!---->
                                                    <div id="public_jobs_ai_button_contextual_sign_in_info_modal"
                                                        class="modal modal--contextual-sign-in"
                                                        data-outlet="public_jobs_ai_button_contextual_sign_in_info_modal">
                                                        <!---->
                                                        <div class="modal__overlay flex items-center bg-color-background-scrim justify-center fixed bottom-0 left-0 right-0 top-0 opacity-0 invisible pointer-events-none z-[1000] transition-[opacity] ease-[cubic-bezier(0.25,0.1,0.25,1.0)] duration-[0.17s]
                    py-4
                    " aria-hidden="true">
                                                            <section aria-modal="true" role="dialog"
                                                                aria-labelledby="public_jobs_ai_button_contextual_sign_in_info_modal-modal-header"
                                                                tabindex="-1" class="max-h-full modal__wrapper overflow-auto p-0 bg-color-surface max-w-[1128px] min-h-[160px] relative scale-[0.25] shadow-sm shadow-color-border-faint transition-[transform] ease-[cubic-bezier(0.25,0.1,0.25,1.0)] duration-[0.33s] focus:outline-0
                      
                      w-[1128px] mamabear:w-[744px] babybear:w-[360px]
                      
                      rounded-md">
        
                                                                <button class="modal__dismiss btn-tertiary h-[40px] w-[40px] p-0 rounded-full indent-0
                          contextual-sign-in-modal__modal-dismiss absolute right-0 m-[20px] cursor-pointer" aria-label="Dismiss" data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_modal_dismiss">
                        <icon class="contextual-sign-in-modal__modal-dismiss-icon" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/gs508lg3t2o81tq7pmcgn6m2"></icon>
                      </button>
        
                                                                <div class="modal__main w-full">
        
                                                                    <div
                                                                        class="contextual-sign-in-modal__screen contextual-sign-in-modal__context-screen flex flex-col my-4 mx-3">
        
        
                                                                        <img class="inline-block relative
                  
                  w-16 h-16
                   contextual-sign-in-modal__img m-auto" data-delayed-url="https://media.licdn.com/dms/image/v2/D560BAQGKqLvQGwC3zg/company-logo_100_100/B56ZfRMtH6HUAU-/0/1751561458436/dataannotationtech_logo?e=2147483647&amp;v=beta&amp;t=tW1D6LXbvVVnNgn7S9LDHUSmbWTU7JaGEjyBOihkbSg" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/cs8pjfgyw96g44ln9r7tct85f" alt>
        
                                                                        <h2 class="contextual-sign-in-modal__context-screen-title font-bold font-sans text-xl text-color-text my-2 mx-4 text-center"
                                                                            id="public_jobs_ai_button_contextual_sign_in_info_modal-modal-header">
                                                                            Sign in to access AI-powered advices
                                                                        </h2>
                                                                        <!---->
                                                                        <!---->
                                                                        <div
                                                                            class="contextual-sign-in-modal__btn-container m-auto w-[320px] babybear:w-full">
                                                                            <!---->
        
                                                                            <div class="w-full max-w-[400px] mx-auto">
        
        
        
                                                                                <div class="google-auth-button">
                                                                                    <!---->
                                                                                    <div class="google-auth-button__placeholder mx-auto
                  " data-theme="filled_blue" data-logo-alignment="center" data-locale="en_US" role="button"
                                                                                        aria-label="Continue with google"></div>
                                                                                    <!---->
                                                                                </div>
        
                                                                            </div>
        
        
        
        
        
        
        
        
        
        
        
                                                                            <div class="sign-in-modal"
                                                                                data-impression-id="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal">
        
        
        
        
                                                                                <button class="sign-in-modal__outlet-btn cursor-pointer btn-md btn-primary btn-secondary" data-tracking-client-ingraph data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_outlet-button" data-modal="public_jobs_ai_button_contextual_sign_in_info_modal_sign-in-modal">
        <!---->              Sign in
                  </button>
        
        
        
        
        
        
                                                                                <div class>
                                                                                    <!---->
                                                                                    <div id="public_jobs_ai_button_contextual_sign_in_info_modal_sign-in-modal"
                                                                                        class="modal modal--sign-in"
                                                                                        data-outlet="public_jobs_ai_button_contextual_sign_in_info_modal_sign-in-modal">
                                                                                        <!---->
                                                                                        <div class="modal__overlay flex items-center bg-color-background-scrim justify-center fixed bottom-0 left-0 right-0 top-0 opacity-0 invisible pointer-events-none z-[1000] transition-[opacity] ease-[cubic-bezier(0.25,0.1,0.25,1.0)] duration-[0.17s]
                    py-4
                    " aria-hidden="true">
                                                                                            <section aria-modal="true"
                                                                                                role="dialog"
                                                                                                aria-labelledby="public_jobs_ai_button_contextual_sign_in_info_modal_sign-in-modal-modal-header"
                                                                                                tabindex="-1" class="max-h-full modal__wrapper overflow-auto p-0 bg-color-surface max-w-[1128px] min-h-[160px] relative scale-[0.25] shadow-sm shadow-color-border-faint transition-[transform] ease-[cubic-bezier(0.25,0.1,0.25,1.0)] duration-[0.33s] focus:outline-0
                      
                      w-[1128px] mamabear:w-[744px] babybear:w-[360px]
                      
                      rounded-md">
        
                                                                                                <button class="modal__dismiss btn-tertiary h-[40px] w-[40px] p-0 rounded-full indent-0 sign-in-modal__dismiss absolute right-0 cursor-pointer m-[20px]" aria-label="Dismiss" data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_dismiss">
                      <icon class="sign-in-modal__dismiss-icon" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/gs508lg3t2o81tq7pmcgn6m2"></icon>
                    </button>
        
                                                                                                <div class="modal__main w-full">
        
                                                                                                    <div class="sign-in-modal__screen flex flex-col py-4 w-[513px] babybear:w-full
                      px-3">
                                                                                                        <h2 class="sign-in-modal__header font-sans text-display-md text-color-text
                        ">
                                                                                                            Welcome back
                                                                                                        </h2>
        
        
        
        
        
        
        
        
        
        
        
        
                                                                                                        <code id="i18n_sign_in_form_show_text" style="display: none"><!--"Show"--></code>
                                                                                                        <code id="i18n_sign_in_form_show_label" style="display: none"><!--"Show your LinkedIn password"--></code>
                                                                                                        <code id="i18n_sign_in_form_hide_text" style="display: none"><!--"Hide"--></code>
                                                                                                        <code id="i18n_sign_in_form_hide_label" style="display: none"><!--"Hide your LinkedIn password"--></code>
        
        
                                                                                                        <code id="i18n_username_error_empty" style="display: none"><!--"Please enter an email address or phone number"--></code>
        
                                                                                                        <code id="i18n_username_error_too_long" style="display: none"><!--"Email or phone number must be between 3 to 128 characters"--></code>
                                                                                                        <code id="i18n_username_error_too_short" style="display: none"><!--"Email or phone number must be between 3 to 128 characters"--></code>
        
        
                                                                                                        <code id="i18n_password_error_empty" style="display: none"><!--"Please enter a password"--></code>
        
                                                                                                        <code id="i18n_password_error_too_short" style="display: none"><!--"The password you provided must have at least 6 characters"--></code>
        
                                                                                                        <code id="i18n_password_error_too_long" style="display: none"><!--"The password you provided must have at most 400 characters"--></code>
        
                                                                                                        <!---->
                                                                                                        <form
                                                                                                            data-id="sign-in-form"
                                                                                                            action="https://www.linkedin.com/uas/login-submit"
                                                                                                            method="post"
                                                                                                            novalidate
                                                                                                            class="mt-1.5 mb-2">
                                                                                                            <input name="loginCsrfParam" value="bacd1dd4-3ebe-42a1-8cc3-6bc18ca70c81" type="hidden">
        
                                                                                                            <div
                                                                                                                class="flex flex-col">
        
                                                                                                                <div class="mt-1.5"
                                                                                                                    data-js-module-id="guest-input">
                                                                                                                    <div
                                                                                                                        class="flex flex-col">
                                                                                                                        <label class="input-label mb-1" for="public_jobs_ai_button_contextual_sign_in_info_modal_sign-in-modal_session_key">
                  Email or phone
                </label>
                                                                                                                        <div
                                                                                                                            class="text-input flex">
                                                                                                                            <input class="text-color-text font-sans text-md outline-0 bg-color-transparent w-full" autocomplete="username" id="public_jobs_ai_button_contextual_sign_in_info_modal_sign-in-modal_session_key" name="session_key" required data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_sign-in-session-key" data-tracking-client-ingraph type="text">
        
                </div>
                                                                                                                        </div>
        
                                                                                                                        <p class="input-helper mt-1.5"
                                                                                                                            for="public_jobs_ai_button_contextual_sign_in_info_modal_sign-in-modal_session_key"
                                                                                                                            role="alert"
                                                                                                                            data-js-module-id="guest-input__message">
                                                                                                                        </p>
                                                                                                                    </div>
        
        
        
                                                                                                                    <div class="mt-1.5"
                                                                                                                        data-js-module-id="guest-input">
                                                                                                                        <div
                                                                                                                            class="flex flex-col">
                                                                                                                            <label class="input-label mb-1" for="public_jobs_ai_button_contextual_sign_in_info_modal_sign-in-modal_session_password">
                  Password
                </label>
                                                                                                                            <div
                                                                                                                                class="text-input flex">
                                                                                                                                <input class="text-color-text font-sans text-md outline-0 bg-color-transparent w-full" autocomplete="current-password" id="public_jobs_ai_button_contextual_sign_in_info_modal_sign-in-modal_session_password" name="session_password" required data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_sign-in-password" data-tracking-client-ingraph type="password">
        
                                                                                                                                <button aria-live="assertive" aria-relevant="text" data-id="sign-in-form__password-visibility-toggle" class="font-sans text-md font-bold text-color-action z-10 ml-[12px] hover:cursor-pointer" aria-label="Show your LinkedIn password" data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_sign-in-password-visibility-toggle-btn" type="button">Show</button>
        
                                                                                                                            </div>
                                                                                                                        </div>
        
                                                                                                                        <p class="input-helper mt-1.5"
                                                                                                                            for="public_jobs_ai_button_contextual_sign_in_info_modal_sign-in-modal_session_password"
                                                                                                                            role="alert"
                                                                                                                            data-js-module-id="guest-input__message">
                                                                                                                        </p>
                                                                                                                    </div>
        
        
                                                                                                                    <input name="session_redirect" type="hidden">
        
                                                                                                                    <!---->
                                                                                                                </div>
        
                                                                                                                <div data-id="sign-in-form__footer"
                                                                                                                    class="flex justify-between
                  sign-in-form__footer--full-width">
                                                                                                                    <a data-id="sign-in-form__forgot-password"
                                                                                                                        class="font-sans text-md font-bold link leading-regular
                    sign-in-form__forgot-password--full-width" href="https://www.linkedin.com/uas/request-password-reset?trk=public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_forgot_password"
                                                                                                                        data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_forgot_password"
                                                                                                                        data-tracking-will-navigate>Forgot
                                                                                                                        password?</a>
        
                                                                                                                    <!---->
                                                                                                                    <input name="trk" value="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_sign-in-submit" type="hidden">
                                                                                                                    <button class="btn-md btn-primary flex-shrink-0 cursor-pointer
                    sign-in-form__submit-btn--full-width" data-id="sign-in-form__submit-btn" data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_sign-in-submit-btn" data-tracking-client-ingraph data-tracking-litms type="submit">
                  Sign in
                </button>
                                                                                                                </div>
                                                                                                                <div
                                                                                                                    class="sign-in-form__divider left-right-divider pt-2 pb-3">
                                                                                                                    <p
                                                                                                                        class="sign-in-form__divider-text font-sans text-sm text-color-text px-2">
                                                                                                                        or
                                                                                                                    </p>
                                                                                                                </div>
                                                                                                        </form>
                                                                                                        <div
                                                                                                            class="w-full max-w-[400px] mx-auto">
        
        
        
                                                                                                            <div class="google-auth-button"
                                                                                                                data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_google-auth-button"
                                                                                                                data-tracking-client-ingraph>
        
        
        
                                                                                                                <p class="linkedin-tc__text text-color-text-low-emphasis text-xs pb-2"
                                                                                                                    data-impression-id="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal__button-skip-tc-text">
                                                                                                                    By clicking
                                                                                                                    Continue to
                                                                                                                    join or sign
                                                                                                                    in, you
                                                                                                                    agree to
                                                                                                                    LinkedIn’s
                                                                                                                    <a href="/legal/user-agreement?trk=public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_auth-button_user-agreement"
                                                                                                                        target="_blank"
                                                                                                                        data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_auth-button_user-agreement"
                                                                                                                        data-tracking-will-navigate="true">User
                                                                                                                        Agreement</a>,
                                                                                                                    <a href="/legal/privacy-policy?trk=public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_auth-button_privacy-policy"
                                                                                                                        target="_blank"
                                                                                                                        data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_auth-button_privacy-policy"
                                                                                                                        data-tracking-will-navigate="true">Privacy
                                                                                                                        Policy</a>,
                                                                                                                    and <a
                                                                                                                        href="/legal/cookie-policy?trk=public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_auth-button_cookie-policy"
                                                                                                                        target="_blank"
                                                                                                                        data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_auth-button_cookie-policy"
                                                                                                                        data-tracking-will-navigate="true">Cookie
                                                                                                                        Policy</a>.
                                                                                                                </p>
        
                                                                                                                <div class="google-auth-button__placeholder mx-auto
                  google-auth-button__placeholder--black-border" data-theme="outline" data-logo-alignment="center" data-locale="en_US"
                                                                                                                    role="button"
                                                                                                                    aria-label="Continue with google"
                                                                                                                    data-safe-to-skip-tnc-redirect>
                                                                                                                </div>
                                                                                                                <!---->
                                                                                                            </div>
        
                                                                                                        </div>
                                                                                                        <!---->
                                                                                                        <p class="sign-in-modal__join-now m-auto font-sans text-md text-color-text
                          mt-2">
                                                                                                            New to LinkedIn? <a
                                                                                                                href="https://www.linkedin.com/signup/cold-join?source=jobs_registration&trk=public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_join-link"
                                                                                                                data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_join-link"
                                                                                                                data-tracking-will-navigate="true"
                                                                                                                class="sign-in-modal__join-link">Join
                                                                                                                now</a>
                                                                                                        </p>
                                                                                                    </div>
        
                                                                                                </div>
        
                                                                                                <!---->
                                                                                            </section>
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
        
                                                                                <!---->
                                                                            </div>
        
        
        
                                                                            <div
                                                                                class="contextual-sign-in-modal__divider left-right-divider">
                                                                                <p
                                                                                    class="contextual-sign-in-modal__divider-text font-sans text-sm text-color-text px-2">
                                                                                    or
                                                                                </p>
                                                                            </div>
        
        
                                                                        </div>
                                                                        <p
                                                                            class="contextual-sign-in-modal__join-now m-auto font-sans text-md text-color-text my-1">
                                                                            New to LinkedIn? <a
                                                                                href="https://www.linkedin.com/signup/cold-join?source=jobs_registration&trk=public_jobs_ai_button_cta_contextual-sign-in-modal_join-link"
                                                                                data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_join-link"
                                                                                data-tracking-will-navigate="true"
                                                                                class="contextual-sign-in-modal__join-link">Join
                                                                                now</a>
                                                                        </p>
        
        
        
                                                                        <p class="linkedin-tc__text text-color-text-low-emphasis text-xs pb-2 contextual-sign-in-modal__terms-and-conditions m-auto w-[320px] pt-2 babybear:w-full"
                                                                            data-impression-id="linkedin-tc__button-skip-tc-text">
                                                                            By clicking Continue to join or sign in, you agree
                                                                            to LinkedIn’s <a
                                                                                href="/legal/user-agreement?trk=linkedin-tc_auth-button_user-agreement"
                                                                                target="_blank"
                                                                                data-tracking-control-name="linkedin-tc_auth-button_user-agreement"
                                                                                data-tracking-will-navigate="true">User
                                                                                Agreement</a>, <a
                                                                                href="/legal/privacy-policy?trk=linkedin-tc_auth-button_privacy-policy"
                                                                                target="_blank"
                                                                                data-tracking-control-name="linkedin-tc_auth-button_privacy-policy"
                                                                                data-tracking-will-navigate="true">Privacy
                                                                                Policy</a>, and <a
                                                                                href="/legal/cookie-policy?trk=linkedin-tc_auth-button_cookie-policy"
                                                                                target="_blank"
                                                                                data-tracking-control-name="linkedin-tc_auth-button_cookie-policy"
                                                                                data-tracking-will-navigate="true">Cookie
                                                                                Policy</a>.
                                                                        </p>
        
                                                                    </div>
        
                                                                </div>
        
                                                                <!---->
                                                            </section>
                                                        </div>
                                                    </div>
                                                </div>
        
                                                <!---->
                                                <!---->
                                            </div>
        
        
        
        
        
        
        
        
        
        
        
                                            <div class="contextual-sign-in-modal"
                                                data-impression-id="public_jobs_ai_button_cta_contextual-sign-in-modal">
                                                <!---->
        
        
        
                                                <div class>
                                                    <!---->
                                                    <div id="public_jobs_ai_button_fit_contextual_sign_in_info_modal"
                                                        class="modal modal--contextual-sign-in"
                                                        data-outlet="public_jobs_ai_button_fit_contextual_sign_in_info_modal">
                                                        <!---->
                                                        <div class="modal__overlay flex items-center bg-color-background-scrim justify-center fixed bottom-0 left-0 right-0 top-0 opacity-0 invisible pointer-events-none z-[1000] transition-[opacity] ease-[cubic-bezier(0.25,0.1,0.25,1.0)] duration-[0.17s]
                    py-4
                    " aria-hidden="true">
                                                            <section aria-modal="true" role="dialog"
                                                                aria-labelledby="public_jobs_ai_button_fit_contextual_sign_in_info_modal-modal-header"
                                                                tabindex="-1" class="max-h-full modal__wrapper overflow-auto p-0 bg-color-surface max-w-[1128px] min-h-[160px] relative scale-[0.25] shadow-sm shadow-color-border-faint transition-[transform] ease-[cubic-bezier(0.25,0.1,0.25,1.0)] duration-[0.33s] focus:outline-0
                      
                      w-[1128px] mamabear:w-[744px] babybear:w-[360px]
                      
                      rounded-md">
        
                                                                <button class="modal__dismiss btn-tertiary h-[40px] w-[40px] p-0 rounded-full indent-0
                          contextual-sign-in-modal__modal-dismiss absolute right-0 m-[20px] cursor-pointer" aria-label="Dismiss" data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_modal_dismiss">
                        <icon class="contextual-sign-in-modal__modal-dismiss-icon" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/gs508lg3t2o81tq7pmcgn6m2"></icon>
                      </button>
        
                                                                <div class="modal__main w-full">
        
                                                                    <div
                                                                        class="contextual-sign-in-modal__screen contextual-sign-in-modal__context-screen flex flex-col my-4 mx-3">
        
        
                                                                        <img class="inline-block relative
                  
                  w-16 h-16
                   contextual-sign-in-modal__img m-auto" data-delayed-url="https://media.licdn.com/dms/image/v2/D560BAQGKqLvQGwC3zg/company-logo_100_100/B56ZfRMtH6HUAU-/0/1751561458436/dataannotationtech_logo?e=2147483647&amp;v=beta&amp;t=tW1D6LXbvVVnNgn7S9LDHUSmbWTU7JaGEjyBOihkbSg" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/cs8pjfgyw96g44ln9r7tct85f" alt>
        
                                                                        <h2 class="contextual-sign-in-modal__context-screen-title font-bold font-sans text-xl text-color-text my-2 mx-4 text-center"
                                                                            id="public_jobs_ai_button_fit_contextual_sign_in_info_modal-modal-header">
                                                                            Sign in to evaluate your skills
                                                                        </h2>
                                                                        <!---->
                                                                        <!---->
                                                                        <div
                                                                            class="contextual-sign-in-modal__btn-container m-auto w-[320px] babybear:w-full">
                                                                            <!---->
        
                                                                            <div class="w-full max-w-[400px] mx-auto">
        
        
        
                                                                                <div class="google-auth-button">
                                                                                    <!---->
                                                                                    <div class="google-auth-button__placeholder mx-auto
                  " data-theme="filled_blue" data-logo-alignment="center" data-locale="en_US" role="button"
                                                                                        aria-label="Continue with google"></div>
                                                                                    <!---->
                                                                                </div>
        
                                                                            </div>
        
        
        
        
        
        
        
        
        
        
        
                                                                            <div class="sign-in-modal"
                                                                                data-impression-id="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal">
        
        
        
        
                                                                                <button class="sign-in-modal__outlet-btn cursor-pointer btn-md btn-primary btn-secondary" data-tracking-client-ingraph data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_outlet-button" data-modal="public_jobs_ai_button_fit_contextual_sign_in_info_modal_sign-in-modal">
        <!---->              Sign in
                  </button>
        
        
        
        
        
        
                                                                                <div class>
                                                                                    <!---->
                                                                                    <div id="public_jobs_ai_button_fit_contextual_sign_in_info_modal_sign-in-modal"
                                                                                        class="modal modal--sign-in"
                                                                                        data-outlet="public_jobs_ai_button_fit_contextual_sign_in_info_modal_sign-in-modal">
                                                                                        <!---->
                                                                                        <div class="modal__overlay flex items-center bg-color-background-scrim justify-center fixed bottom-0 left-0 right-0 top-0 opacity-0 invisible pointer-events-none z-[1000] transition-[opacity] ease-[cubic-bezier(0.25,0.1,0.25,1.0)] duration-[0.17s]
                    py-4
                    " aria-hidden="true">
                                                                                            <section aria-modal="true"
                                                                                                role="dialog"
                                                                                                aria-labelledby="public_jobs_ai_button_fit_contextual_sign_in_info_modal_sign-in-modal-modal-header"
                                                                                                tabindex="-1" class="max-h-full modal__wrapper overflow-auto p-0 bg-color-surface max-w-[1128px] min-h-[160px] relative scale-[0.25] shadow-sm shadow-color-border-faint transition-[transform] ease-[cubic-bezier(0.25,0.1,0.25,1.0)] duration-[0.33s] focus:outline-0
                      
                      w-[1128px] mamabear:w-[744px] babybear:w-[360px]
                      
                      rounded-md">
        
                                                                                                <button class="modal__dismiss btn-tertiary h-[40px] w-[40px] p-0 rounded-full indent-0 sign-in-modal__dismiss absolute right-0 cursor-pointer m-[20px]" aria-label="Dismiss" data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_dismiss">
                      <icon class="sign-in-modal__dismiss-icon" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/gs508lg3t2o81tq7pmcgn6m2"></icon>
                    </button>
        
                                                                                                <div class="modal__main w-full">
        
                                                                                                    <div class="sign-in-modal__screen flex flex-col py-4 w-[513px] babybear:w-full
                      px-3">
                                                                                                        <h2 class="sign-in-modal__header font-sans text-display-md text-color-text
                        ">
                                                                                                            Welcome back
                                                                                                        </h2>
        
        
        
        
        
        
        
        
        
        
        
        
                                                                                                        <code id="i18n_sign_in_form_show_text" style="display: none"><!--"Show"--></code>
                                                                                                        <code id="i18n_sign_in_form_show_label" style="display: none"><!--"Show your LinkedIn password"--></code>
                                                                                                        <code id="i18n_sign_in_form_hide_text" style="display: none"><!--"Hide"--></code>
                                                                                                        <code id="i18n_sign_in_form_hide_label" style="display: none"><!--"Hide your LinkedIn password"--></code>
        
        
                                                                                                        <code id="i18n_username_error_empty" style="display: none"><!--"Please enter an email address or phone number"--></code>
        
                                                                                                        <code id="i18n_username_error_too_long" style="display: none"><!--"Email or phone number must be between 3 to 128 characters"--></code>
                                                                                                        <code id="i18n_username_error_too_short" style="display: none"><!--"Email or phone number must be between 3 to 128 characters"--></code>
        
        
                                                                                                        <code id="i18n_password_error_empty" style="display: none"><!--"Please enter a password"--></code>
        
                                                                                                        <code id="i18n_password_error_too_short" style="display: none"><!--"The password you provided must have at least 6 characters"--></code>
        
                                                                                                        <code id="i18n_password_error_too_long" style="display: none"><!--"The password you provided must have at most 400 characters"--></code>
        
                                                                                                        <!---->
                                                                                                        <form
                                                                                                            data-id="sign-in-form"
                                                                                                            action="https://www.linkedin.com/uas/login-submit"
                                                                                                            method="post"
                                                                                                            novalidate
                                                                                                            class="mt-1.5 mb-2">
                                                                                                            <input name="loginCsrfParam" value="bacd1dd4-3ebe-42a1-8cc3-6bc18ca70c81" type="hidden">
        
                                                                                                            <div
                                                                                                                class="flex flex-col">
        
                                                                                                                <div class="mt-1.5"
                                                                                                                    data-js-module-id="guest-input">
                                                                                                                    <div
                                                                                                                        class="flex flex-col">
                                                                                                                        <label class="input-label mb-1" for="public_jobs_ai_button_fit_contextual_sign_in_info_modal_sign-in-modal_session_key">
                  Email or phone
                </label>
                                                                                                                        <div
                                                                                                                            class="text-input flex">
                                                                                                                            <input class="text-color-text font-sans text-md outline-0 bg-color-transparent w-full" autocomplete="username" id="public_jobs_ai_button_fit_contextual_sign_in_info_modal_sign-in-modal_session_key" name="session_key" required data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_sign-in-session-key" data-tracking-client-ingraph type="text">
        
                </div>
                                                                                                                        </div>
        
                                                                                                                        <p class="input-helper mt-1.5"
                                                                                                                            for="public_jobs_ai_button_fit_contextual_sign_in_info_modal_sign-in-modal_session_key"
                                                                                                                            role="alert"
                                                                                                                            data-js-module-id="guest-input__message">
                                                                                                                        </p>
                                                                                                                    </div>
        
        
        
                                                                                                                    <div class="mt-1.5"
                                                                                                                        data-js-module-id="guest-input">
                                                                                                                        <div
                                                                                                                            class="flex flex-col">
                                                                                                                            <label class="input-label mb-1" for="public_jobs_ai_button_fit_contextual_sign_in_info_modal_sign-in-modal_session_password">
                  Password
                </label>
                                                                                                                            <div
                                                                                                                                class="text-input flex">
                                                                                                                                <input class="text-color-text font-sans text-md outline-0 bg-color-transparent w-full" autocomplete="current-password" id="public_jobs_ai_button_fit_contextual_sign_in_info_modal_sign-in-modal_session_password" name="session_password" required data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_sign-in-password" data-tracking-client-ingraph type="password">
        
                                                                                                                                <button aria-live="assertive" aria-relevant="text" data-id="sign-in-form__password-visibility-toggle" class="font-sans text-md font-bold text-color-action z-10 ml-[12px] hover:cursor-pointer" aria-label="Show your LinkedIn password" data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_sign-in-password-visibility-toggle-btn" type="button">Show</button>
        
                                                                                                                            </div>
                                                                                                                        </div>
        
                                                                                                                        <p class="input-helper mt-1.5"
                                                                                                                            for="public_jobs_ai_button_fit_contextual_sign_in_info_modal_sign-in-modal_session_password"
                                                                                                                            role="alert"
                                                                                                                            data-js-module-id="guest-input__message">
                                                                                                                        </p>
                                                                                                                    </div>
        
        
                                                                                                                    <input name="session_redirect" type="hidden">
        
                                                                                                                    <!---->
                                                                                                                </div>
        
                                                                                                                <div data-id="sign-in-form__footer"
                                                                                                                    class="flex justify-between
                  sign-in-form__footer--full-width">
                                                                                                                    <a data-id="sign-in-form__forgot-password"
                                                                                                                        class="font-sans text-md font-bold link leading-regular
                    sign-in-form__forgot-password--full-width" href="https://www.linkedin.com/uas/request-password-reset?trk=public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_forgot_password"
                                                                                                                        data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_forgot_password"
                                                                                                                        data-tracking-will-navigate>Forgot
                                                                                                                        password?</a>
        
                                                                                                                    <!---->
                                                                                                                    <input name="trk" value="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_sign-in-submit" type="hidden">
                                                                                                                    <button class="btn-md btn-primary flex-shrink-0 cursor-pointer
                    sign-in-form__submit-btn--full-width" data-id="sign-in-form__submit-btn" data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_sign-in-submit-btn" data-tracking-client-ingraph data-tracking-litms type="submit">
                  Sign in
                </button>
                                                                                                                </div>
                                                                                                                <div
                                                                                                                    class="sign-in-form__divider left-right-divider pt-2 pb-3">
                                                                                                                    <p
                                                                                                                        class="sign-in-form__divider-text font-sans text-sm text-color-text px-2">
                                                                                                                        or
                                                                                                                    </p>
                                                                                                                </div>
                                                                                                        </form>
                                                                                                        <div
                                                                                                            class="w-full max-w-[400px] mx-auto">
        
        
        
                                                                                                            <div class="google-auth-button"
                                                                                                                data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_google-auth-button"
                                                                                                                data-tracking-client-ingraph>
        
        
        
                                                                                                                <p class="linkedin-tc__text text-color-text-low-emphasis text-xs pb-2"
                                                                                                                    data-impression-id="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal__button-skip-tc-text">
                                                                                                                    By clicking
                                                                                                                    Continue to
                                                                                                                    join or sign
                                                                                                                    in, you
                                                                                                                    agree to
                                                                                                                    LinkedIn’s
                                                                                                                    <a href="/legal/user-agreement?trk=public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_auth-button_user-agreement"
                                                                                                                        target="_blank"
                                                                                                                        data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_auth-button_user-agreement"
                                                                                                                        data-tracking-will-navigate="true">User
                                                                                                                        Agreement</a>,
                                                                                                                    <a href="/legal/privacy-policy?trk=public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_auth-button_privacy-policy"
                                                                                                                        target="_blank"
                                                                                                                        data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_auth-button_privacy-policy"
                                                                                                                        data-tracking-will-navigate="true">Privacy
                                                                                                                        Policy</a>,
                                                                                                                    and <a
                                                                                                                        href="/legal/cookie-policy?trk=public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_auth-button_cookie-policy"
                                                                                                                        target="_blank"
                                                                                                                        data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_auth-button_cookie-policy"
                                                                                                                        data-tracking-will-navigate="true">Cookie
                                                                                                                        Policy</a>.
                                                                                                                </p>
        
                                                                                                                <div class="google-auth-button__placeholder mx-auto
                  google-auth-button__placeholder--black-border" data-theme="outline" data-logo-alignment="center" data-locale="en_US"
                                                                                                                    role="button"
                                                                                                                    aria-label="Continue with google"
                                                                                                                    data-safe-to-skip-tnc-redirect>
                                                                                                                </div>
                                                                                                                <!---->
                                                                                                            </div>
        
                                                                                                        </div>
                                                                                                        <!---->
                                                                                                        <p class="sign-in-modal__join-now m-auto font-sans text-md text-color-text
                          mt-2">
                                                                                                            New to LinkedIn? <a
                                                                                                                href="https://www.linkedin.com/signup/cold-join?source=jobs_registration&trk=public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_join-link"
                                                                                                                data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_join-link"
                                                                                                                data-tracking-will-navigate="true"
                                                                                                                class="sign-in-modal__join-link">Join
                                                                                                                now</a>
                                                                                                        </p>
                                                                                                    </div>
        
                                                                                                </div>
        
                                                                                                <!---->
                                                                                            </section>
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
        
                                                                                <!---->
                                                                            </div>
        
        
        
                                                                            <div
                                                                                class="contextual-sign-in-modal__divider left-right-divider">
                                                                                <p
                                                                                    class="contextual-sign-in-modal__divider-text font-sans text-sm text-color-text px-2">
                                                                                    or
                                                                                </p>
                                                                            </div>
        
        
                                                                        </div>
                                                                        <p
                                                                            class="contextual-sign-in-modal__join-now m-auto font-sans text-md text-color-text my-1">
                                                                            New to LinkedIn? <a
                                                                                href="https://www.linkedin.com/signup/cold-join?source=jobs_registration&trk=public_jobs_ai_button_cta_contextual-sign-in-modal_join-link"
                                                                                data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_join-link"
                                                                                data-tracking-will-navigate="true"
                                                                                class="contextual-sign-in-modal__join-link">Join
                                                                                now</a>
                                                                        </p>
        
        
        
                                                                        <p class="linkedin-tc__text text-color-text-low-emphasis text-xs pb-2 contextual-sign-in-modal__terms-and-conditions m-auto w-[320px] pt-2 babybear:w-full"
                                                                            data-impression-id="linkedin-tc__button-skip-tc-text">
                                                                            By clicking Continue to join or sign in, you agree
                                                                            to LinkedIn’s <a
                                                                                href="/legal/user-agreement?trk=linkedin-tc_auth-button_user-agreement"
                                                                                target="_blank"
                                                                                data-tracking-control-name="linkedin-tc_auth-button_user-agreement"
                                                                                data-tracking-will-navigate="true">User
                                                                                Agreement</a>, <a
                                                                                href="/legal/privacy-policy?trk=linkedin-tc_auth-button_privacy-policy"
                                                                                target="_blank"
                                                                                data-tracking-control-name="linkedin-tc_auth-button_privacy-policy"
                                                                                data-tracking-will-navigate="true">Privacy
                                                                                Policy</a>, and <a
                                                                                href="/legal/cookie-policy?trk=linkedin-tc_auth-button_cookie-policy"
                                                                                target="_blank"
                                                                                data-tracking-control-name="linkedin-tc_auth-button_cookie-policy"
                                                                                data-tracking-will-navigate="true">Cookie
                                                                                Policy</a>.
                                                                        </p>
        
                                                                    </div>
        
                                                                </div>
        
                                                                <!---->
                                                            </section>
                                                        </div>
                                                    </div>
                                                </div>
        
                                                <!---->
                                                <!---->
                                            </div>
        
        
        
        
        
        
        
        
        
        
        
                                            <div class="contextual-sign-in-modal"
                                                data-impression-id="public_jobs_ai_button_cta_contextual-sign-in-modal">
                                                <!---->
        
        
        
                                                <div class>
                                                    <!---->
                                                    <div id="public_jobs_ai_button_resume_contextual_sign_in_info_modal"
                                                        class="modal modal--contextual-sign-in"
                                                        data-outlet="public_jobs_ai_button_resume_contextual_sign_in_info_modal">
                                                        <!---->
                                                        <div class="modal__overlay flex items-center bg-color-background-scrim justify-center fixed bottom-0 left-0 right-0 top-0 opacity-0 invisible pointer-events-none z-[1000] transition-[opacity] ease-[cubic-bezier(0.25,0.1,0.25,1.0)] duration-[0.17s]
                    py-4
                    " aria-hidden="true">
                                                            <section aria-modal="true" role="dialog"
                                                                aria-labelledby="public_jobs_ai_button_resume_contextual_sign_in_info_modal-modal-header"
                                                                tabindex="-1" class="max-h-full modal__wrapper overflow-auto p-0 bg-color-surface max-w-[1128px] min-h-[160px] relative scale-[0.25] shadow-sm shadow-color-border-faint transition-[transform] ease-[cubic-bezier(0.25,0.1,0.25,1.0)] duration-[0.33s] focus:outline-0
                      
                      w-[1128px] mamabear:w-[744px] babybear:w-[360px]
                      
                      rounded-md">
        
                                                                <button class="modal__dismiss btn-tertiary h-[40px] w-[40px] p-0 rounded-full indent-0
                          contextual-sign-in-modal__modal-dismiss absolute right-0 m-[20px] cursor-pointer" aria-label="Dismiss" data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_modal_dismiss">
                        <icon class="contextual-sign-in-modal__modal-dismiss-icon" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/gs508lg3t2o81tq7pmcgn6m2"></icon>
                      </button>
        
                                                                <div class="modal__main w-full">
        
                                                                    <div
                                                                        class="contextual-sign-in-modal__screen contextual-sign-in-modal__context-screen flex flex-col my-4 mx-3">
        
        
                                                                        <img class="inline-block relative
                  
                  w-16 h-16
                   contextual-sign-in-modal__img m-auto" data-delayed-url="https://media.licdn.com/dms/image/v2/D560BAQGKqLvQGwC3zg/company-logo_100_100/B56ZfRMtH6HUAU-/0/1751561458436/dataannotationtech_logo?e=2147483647&amp;v=beta&amp;t=tW1D6LXbvVVnNgn7S9LDHUSmbWTU7JaGEjyBOihkbSg" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/cs8pjfgyw96g44ln9r7tct85f" alt>
        
                                                                        <h2 class="contextual-sign-in-modal__context-screen-title font-bold font-sans text-xl text-color-text my-2 mx-4 text-center"
                                                                            id="public_jobs_ai_button_resume_contextual_sign_in_info_modal-modal-header">
                                                                            Sign in to tailor your resume
                                                                        </h2>
                                                                        <!---->
                                                                        <!---->
                                                                        <div
                                                                            class="contextual-sign-in-modal__btn-container m-auto w-[320px] babybear:w-full">
                                                                            <!---->
        
                                                                            <div class="w-full max-w-[400px] mx-auto">
        
        
        
                                                                                <div class="google-auth-button">
                                                                                    <!---->
                                                                                    <div class="google-auth-button__placeholder mx-auto
                  " data-theme="filled_blue" data-logo-alignment="center" data-locale="en_US" role="button"
                                                                                        aria-label="Continue with google"></div>
                                                                                    <!---->
                                                                                </div>
        
                                                                            </div>
        
        
        
        
        
        
        
        
        
        
        
                                                                            <div class="sign-in-modal"
                                                                                data-impression-id="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal">
        
        
        
        
                                                                                <button class="sign-in-modal__outlet-btn cursor-pointer btn-md btn-primary btn-secondary" data-tracking-client-ingraph data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_outlet-button" data-modal="public_jobs_ai_button_resume_contextual_sign_in_info_modal_sign-in-modal">
        <!---->              Sign in
                  </button>
        
        
        
        
        
        
                                                                                <div class>
                                                                                    <!---->
                                                                                    <div id="public_jobs_ai_button_resume_contextual_sign_in_info_modal_sign-in-modal"
                                                                                        class="modal modal--sign-in"
                                                                                        data-outlet="public_jobs_ai_button_resume_contextual_sign_in_info_modal_sign-in-modal">
                                                                                        <!---->
                                                                                        <div class="modal__overlay flex items-center bg-color-background-scrim justify-center fixed bottom-0 left-0 right-0 top-0 opacity-0 invisible pointer-events-none z-[1000] transition-[opacity] ease-[cubic-bezier(0.25,0.1,0.25,1.0)] duration-[0.17s]
                    py-4
                    " aria-hidden="true">
                                                                                            <section aria-modal="true"
                                                                                                role="dialog"
                                                                                                aria-labelledby="public_jobs_ai_button_resume_contextual_sign_in_info_modal_sign-in-modal-modal-header"
                                                                                                tabindex="-1" class="max-h-full modal__wrapper overflow-auto p-0 bg-color-surface max-w-[1128px] min-h-[160px] relative scale-[0.25] shadow-sm shadow-color-border-faint transition-[transform] ease-[cubic-bezier(0.25,0.1,0.25,1.0)] duration-[0.33s] focus:outline-0
                      
                      w-[1128px] mamabear:w-[744px] babybear:w-[360px]
                      
                      rounded-md">
        
                                                                                                <button class="modal__dismiss btn-tertiary h-[40px] w-[40px] p-0 rounded-full indent-0 sign-in-modal__dismiss absolute right-0 cursor-pointer m-[20px]" aria-label="Dismiss" data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_dismiss">
                      <icon class="sign-in-modal__dismiss-icon" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/gs508lg3t2o81tq7pmcgn6m2"></icon>
                    </button>
        
                                                                                                <div class="modal__main w-full">
        
                                                                                                    <div class="sign-in-modal__screen flex flex-col py-4 w-[513px] babybear:w-full
                      px-3">
                                                                                                        <h2 class="sign-in-modal__header font-sans text-display-md text-color-text
                        ">
                                                                                                            Welcome back
                                                                                                        </h2>
        
        
        
        
        
        
        
        
        
        
        
        
                                                                                                        <code id="i18n_sign_in_form_show_text" style="display: none"><!--"Show"--></code>
                                                                                                        <code id="i18n_sign_in_form_show_label" style="display: none"><!--"Show your LinkedIn password"--></code>
                                                                                                        <code id="i18n_sign_in_form_hide_text" style="display: none"><!--"Hide"--></code>
                                                                                                        <code id="i18n_sign_in_form_hide_label" style="display: none"><!--"Hide your LinkedIn password"--></code>
        
        
                                                                                                        <code id="i18n_username_error_empty" style="display: none"><!--"Please enter an email address or phone number"--></code>
        
                                                                                                        <code id="i18n_username_error_too_long" style="display: none"><!--"Email or phone number must be between 3 to 128 characters"--></code>
                                                                                                        <code id="i18n_username_error_too_short" style="display: none"><!--"Email or phone number must be between 3 to 128 characters"--></code>
        
        
                                                                                                        <code id="i18n_password_error_empty" style="display: none"><!--"Please enter a password"--></code>
        
                                                                                                        <code id="i18n_password_error_too_short" style="display: none"><!--"The password you provided must have at least 6 characters"--></code>
        
                                                                                                        <code id="i18n_password_error_too_long" style="display: none"><!--"The password you provided must have at most 400 characters"--></code>
        
                                                                                                        <!---->
                                                                                                        <form
                                                                                                            data-id="sign-in-form"
                                                                                                            action="https://www.linkedin.com/uas/login-submit"
                                                                                                            method="post"
                                                                                                            novalidate
                                                                                                            class="mt-1.5 mb-2">
                                                                                                            <input name="loginCsrfParam" value="bacd1dd4-3ebe-42a1-8cc3-6bc18ca70c81" type="hidden">
        
                                                                                                            <div
                                                                                                                class="flex flex-col">
        
                                                                                                                <div class="mt-1.5"
                                                                                                                    data-js-module-id="guest-input">
                                                                                                                    <div
                                                                                                                        class="flex flex-col">
                                                                                                                        <label class="input-label mb-1" for="public_jobs_ai_button_resume_contextual_sign_in_info_modal_sign-in-modal_session_key">
                  Email or phone
                </label>
                                                                                                                        <div
                                                                                                                            class="text-input flex">
                                                                                                                            <input class="text-color-text font-sans text-md outline-0 bg-color-transparent w-full" autocomplete="username" id="public_jobs_ai_button_resume_contextual_sign_in_info_modal_sign-in-modal_session_key" name="session_key" required data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_sign-in-session-key" data-tracking-client-ingraph type="text">
        
                </div>
                                                                                                                        </div>
        
                                                                                                                        <p class="input-helper mt-1.5"
                                                                                                                            for="public_jobs_ai_button_resume_contextual_sign_in_info_modal_sign-in-modal_session_key"
                                                                                                                            role="alert"
                                                                                                                            data-js-module-id="guest-input__message">
                                                                                                                        </p>
                                                                                                                    </div>
        
        
        
                                                                                                                    <div class="mt-1.5"
                                                                                                                        data-js-module-id="guest-input">
                                                                                                                        <div
                                                                                                                            class="flex flex-col">
                                                                                                                            <label class="input-label mb-1" for="public_jobs_ai_button_resume_contextual_sign_in_info_modal_sign-in-modal_session_password">
                  Password
                </label>
                                                                                                                            <div
                                                                                                                                class="text-input flex">
                                                                                                                                <input class="text-color-text font-sans text-md outline-0 bg-color-transparent w-full" autocomplete="current-password" id="public_jobs_ai_button_resume_contextual_sign_in_info_modal_sign-in-modal_session_password" name="session_password" required data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_sign-in-password" data-tracking-client-ingraph type="password">
        
                                                                                                                                <button aria-live="assertive" aria-relevant="text" data-id="sign-in-form__password-visibility-toggle" class="font-sans text-md font-bold text-color-action z-10 ml-[12px] hover:cursor-pointer" aria-label="Show your LinkedIn password" data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_sign-in-password-visibility-toggle-btn" type="button">Show</button>
        
                                                                                                                            </div>
                                                                                                                        </div>
        
                                                                                                                        <p class="input-helper mt-1.5"
                                                                                                                            for="public_jobs_ai_button_resume_contextual_sign_in_info_modal_sign-in-modal_session_password"
                                                                                                                            role="alert"
                                                                                                                            data-js-module-id="guest-input__message">
                                                                                                                        </p>
                                                                                                                    </div>
        
        
                                                                                                                    <input name="session_redirect" type="hidden">
        
                                                                                                                    <!---->
                                                                                                                </div>
        
                                                                                                                <div data-id="sign-in-form__footer"
                                                                                                                    class="flex justify-between
                  sign-in-form__footer--full-width">
                                                                                                                    <a data-id="sign-in-form__forgot-password"
                                                                                                                        class="font-sans text-md font-bold link leading-regular
                    sign-in-form__forgot-password--full-width" href="https://www.linkedin.com/uas/request-password-reset?trk=public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_forgot_password"
                                                                                                                        data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_forgot_password"
                                                                                                                        data-tracking-will-navigate>Forgot
                                                                                                                        password?</a>
        
                                                                                                                    <!---->
                                                                                                                    <input name="trk" value="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_sign-in-submit" type="hidden">
                                                                                                                    <button class="btn-md btn-primary flex-shrink-0 cursor-pointer
                    sign-in-form__submit-btn--full-width" data-id="sign-in-form__submit-btn" data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_sign-in-submit-btn" data-tracking-client-ingraph data-tracking-litms type="submit">
                  Sign in
                </button>
                                                                                                                </div>
                                                                                                                <div
                                                                                                                    class="sign-in-form__divider left-right-divider pt-2 pb-3">
                                                                                                                    <p
                                                                                                                        class="sign-in-form__divider-text font-sans text-sm text-color-text px-2">
                                                                                                                        or
                                                                                                                    </p>
                                                                                                                </div>
                                                                                                        </form>
                                                                                                        <div
                                                                                                            class="w-full max-w-[400px] mx-auto">
        
        
        
                                                                                                            <div class="google-auth-button"
                                                                                                                data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_google-auth-button"
                                                                                                                data-tracking-client-ingraph>
        
        
        
                                                                                                                <p class="linkedin-tc__text text-color-text-low-emphasis text-xs pb-2"
                                                                                                                    data-impression-id="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal__button-skip-tc-text">
                                                                                                                    By clicking
                                                                                                                    Continue to
                                                                                                                    join or sign
                                                                                                                    in, you
                                                                                                                    agree to
                                                                                                                    LinkedIn’s
                                                                                                                    <a href="/legal/user-agreement?trk=public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_auth-button_user-agreement"
                                                                                                                        target="_blank"
                                                                                                                        data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_auth-button_user-agreement"
                                                                                                                        data-tracking-will-navigate="true">User
                                                                                                                        Agreement</a>,
                                                                                                                    <a href="/legal/privacy-policy?trk=public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_auth-button_privacy-policy"
                                                                                                                        target="_blank"
                                                                                                                        data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_auth-button_privacy-policy"
                                                                                                                        data-tracking-will-navigate="true">Privacy
                                                                                                                        Policy</a>,
                                                                                                                    and <a
                                                                                                                        href="/legal/cookie-policy?trk=public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_auth-button_cookie-policy"
                                                                                                                        target="_blank"
                                                                                                                        data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_auth-button_cookie-policy"
                                                                                                                        data-tracking-will-navigate="true">Cookie
                                                                                                                        Policy</a>.
                                                                                                                </p>
        
                                                                                                                <div class="google-auth-button__placeholder mx-auto
                  google-auth-button__placeholder--black-border" data-theme="outline" data-logo-alignment="center" data-locale="en_US"
                                                                                                                    role="button"
                                                                                                                    aria-label="Continue with google"
                                                                                                                    data-safe-to-skip-tnc-redirect>
                                                                                                                </div>
                                                                                                                <!---->
                                                                                                            </div>
        
                                                                                                        </div>
                                                                                                        <!---->
                                                                                                        <p class="sign-in-modal__join-now m-auto font-sans text-md text-color-text
                          mt-2">
                                                                                                            New to LinkedIn? <a
                                                                                                                href="https://www.linkedin.com/signup/cold-join?source=jobs_registration&trk=public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_join-link"
                                                                                                                data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_sign-in-modal_join-link"
                                                                                                                data-tracking-will-navigate="true"
                                                                                                                class="sign-in-modal__join-link">Join
                                                                                                                now</a>
                                                                                                        </p>
                                                                                                    </div>
        
                                                                                                </div>
        
                                                                                                <!---->
                                                                                            </section>
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
        
                                                                                <!---->
                                                                            </div>
        
        
        
                                                                            <div
                                                                                class="contextual-sign-in-modal__divider left-right-divider">
                                                                                <p
                                                                                    class="contextual-sign-in-modal__divider-text font-sans text-sm text-color-text px-2">
                                                                                    or
                                                                                </p>
                                                                            </div>
        
        
                                                                        </div>
                                                                        <p
                                                                            class="contextual-sign-in-modal__join-now m-auto font-sans text-md text-color-text my-1">
                                                                            New to LinkedIn? <a
                                                                                href="https://www.linkedin.com/signup/cold-join?source=jobs_registration&trk=public_jobs_ai_button_cta_contextual-sign-in-modal_join-link"
                                                                                data-tracking-control-name="public_jobs_ai_button_cta_contextual-sign-in-modal_join-link"
                                                                                data-tracking-will-navigate="true"
                                                                                class="contextual-sign-in-modal__join-link">Join
                                                                                now</a>
                                                                        </p>
        
        
        
                                                                        <p class="linkedin-tc__text text-color-text-low-emphasis text-xs pb-2 contextual-sign-in-modal__terms-and-conditions m-auto w-[320px] pt-2 babybear:w-full"
                                                                            data-impression-id="linkedin-tc__button-skip-tc-text">
                                                                            By clicking Continue to join or sign in, you agree
                                                                            to LinkedIn’s <a
                                                                                href="/legal/user-agreement?trk=linkedin-tc_auth-button_user-agreement"
                                                                                target="_blank"
                                                                                data-tracking-control-name="linkedin-tc_auth-button_user-agreement"
                                                                                data-tracking-will-navigate="true">User
                                                                                Agreement</a>, <a
                                                                                href="/legal/privacy-policy?trk=linkedin-tc_auth-button_privacy-policy"
                                                                                target="_blank"
                                                                                data-tracking-control-name="linkedin-tc_auth-button_privacy-policy"
                                                                                data-tracking-will-navigate="true">Privacy
                                                                                Policy</a>, and <a
                                                                                href="/legal/cookie-policy?trk=linkedin-tc_auth-button_cookie-policy"
                                                                                target="_blank"
                                                                                data-tracking-control-name="linkedin-tc_auth-button_cookie-policy"
                                                                                data-tracking-will-navigate="true">Cookie
                                                                                Policy</a>.
                                                                        </p>
        
                                                                    </div>
        
                                                                </div>
        
                                                                <!---->
                                                            </section>
                                                        </div>
                                                    </div>
                                                </div>
        
                                                <!---->
                                                <!---->
                                            </div>
        
        
                                        </section>
        
        
                                    </div>
                            </div>
                        </section>
        
        
        
                        <div class="decorated-job-posting__details">
                            <!---->
        
        
        
        
        
        
        
        
                            <section class="core-section-container
                my-3 description">
                                <!---->
                                <!---->
                                <!---->
                                <div class="core-section-container__content break-words">
        
        
        
        
        
                                    <!---->
        
                                    <div class="description__text description__text--rich">
        
        
        
        
        
                                        <section class="show-more-less-html" data-max-lines="5">
                                            <div class="show-more-less-html__markup show-more-less-html__markup--clamp-after-5
                    relative overflow-hidden">
                                                We are looking for a Web Developer to join our team to train AI models. You will
                                                measure the progress of these AI chatbots, evaluate their logic, and solve
                                                problems to improve the quality of each
                                                model.<br><br>To apply to this role, you will need to be proficient in either Python and/or JavaScript. Your role will require proficiency in at least one programming language (JavaScript, Python, C#, C++, HTML, SQL, or Swift) in order to solve coding problems (think LeetCode, HackerRank, etc). For each coding problem, you must be able to explain how your solution solves the problem.<br><br><strong>Benefits<br><br></strong>
                                                <ul>
                                                    <li>This is a full-time or part-time REMOTE position</li>
                                                    <li>You’ll be able to choose which projects you want to work on</li>
                                                    <li>You can work on your own schedule</li>
                                                    <li>Projects are paid hourly starting at $40+ USD per hour, with bonuses on
                                                        high-quality and high-volume work<br><br></li>
                                                </ul><strong>Responsibilities<br><br></strong>
                                                <ul>
                                                    <li>Give AI chatbots coding challenges and evaluate their outputs</li>
                                                    <li>Evaluate the quality produced by AI models for correctness and
                                                        performance<br><br></li>
                                                </ul><strong>Qualifications<br><br></strong>
                                                <ul>
                                                    <li>Fluency in English (native or bilingual level)</li>
                                                    <li>Detail-oriented</li>
                                                    <li>Experience with algorithms, data structures, and debugging workflows
                                                    </li>
                                                    <li>A current, in progress, or completed Bachelor’s degree is preferred but
                                                        not required<br><br></li>
                                                </ul><strong>Notes<br><br></strong>Payment is made via PayPal. We will never ask
                                                for any money from you. PayPal will handle any currency conversions from USD.
                                                Only applicants in the United States will be considered for this role. This is
                                                an independent contract position.<br><br>#coder
                </div>
        
        
        
        
        
        
        
                                                <button class="show-more-less-html__button show-more-less-button
                show-more-less-html__button--more
                ml-0.5" data-tracking-control-name="public_jobs_show-more-html-btn" aria-label="Show more" aria-expanded="false">
        <!---->
                
                    Show more
                  
        
                  <icon class="show-more-less-html__button-icon show-more-less-button-icon" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/cyolgscd0imw2ldqppkrb84vo"></icon>
            </button>
        
        
        
        
        
        
        
        
                                                <button class="show-more-less-html__button show-more-less-button
                show-more-less-html__button--less
                ml-0.5" data-tracking-control-name="public_jobs_show-less-html-btn" aria-label="Show less" aria-expanded="true">
        <!---->
                
                    Show less
                  
        
                  <icon class="show-more-less-html__button-icon show-more-less-button-icon" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/4chtt12k98xwnba1nimld2oyg"></icon>
            </button>
        
                                                <!---->
                                        </section>
        
                                    </div>
        
                                    <ul class="description__job-criteria-list">
                                        <li class="description__job-criteria-item">
                                            <h3 class="description__job-criteria-subheader">
                                                Seniority level
                                            </h3>
                                            <span class="description__job-criteria-text description__job-criteria-text--criteria">
                    Entry level
                  </span>
                                        </li>
                                        <li class="description__job-criteria-item">
                                            <h3 class="description__job-criteria-subheader">
                                                Employment type
                                            </h3>
                                            <span class="description__job-criteria-text description__job-criteria-text--criteria">
                    Full-time
                  </span>
                                        </li>
                                        <li class="description__job-criteria-item">
                                            <h3 class="description__job-criteria-subheader">
                                                Job function
                                            </h3>
                                            <span class="description__job-criteria-text description__job-criteria-text--criteria">
                      Engineering and Information Technology
                    </span>
                                        </li>
                                        <li class="description__job-criteria-item">
                                            <h3 class="description__job-criteria-subheader">
                                                Industries
                                            </h3>
                                            <span class="description__job-criteria-text description__job-criteria-text--criteria">
                    Software Development
                    </span>
                                        </li>
                                    </ul>
        
                                </div>
                            </section>
        
        
        
        
        
        
        
        
        
                            <section class="core-section-container
                my-3 find-a-referral">
                                <!---->
                                <!---->
                                <!---->
                                <div class="core-section-container__content break-words">
        
        
        
        
                                    <div class="face-pile flex !no-underline">
        
                                        <div class="face-pile__images-container self-start flex-shrink-0 mr-1 leading-[1]">
        
                                            <img class="inline-block relative
                  rounded-[50%]
                  w-4 h-4
                   face-pile__image border-1 border-solid border-color-transparent -ml-2 first:ml-0" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/1pwz4u0l26mmgognrjkextjg8" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/9c8pery4andzj6ohjkjp54ma2" alt>
        
        
                                            <img class="inline-block relative
                  rounded-[50%]
                  w-4 h-4
                   face-pile__image border-1 border-solid border-color-transparent -ml-2 first:ml-0" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/aazypi5ahtz9gbo8gjz8wwywq" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/9c8pery4andzj6ohjkjp54ma2" alt>
        
        
                                            <img class="inline-block relative
                  rounded-[50%]
                  w-4 h-4
                   face-pile__image border-1 border-solid border-color-transparent -ml-2 first:ml-0" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/5yldnv333msj099qiqkugwplm" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/9c8pery4andzj6ohjkjp54ma2" alt>
        
              </div>
        
        
                                            <div class="find-a-referral__cta-container">
                                                <p>Referrals increase your chances of interviewing at DataAnnotation by 2x</p>
                                                <a class="find-a-referral__cta"
                                                    href="https://www.linkedin.com/login?session_redirect=https%3A%2F%2Fwww%2Elinkedin%2Ecom%2Fsearch%2Fresults%2Fpeople%2F%3FfacetCurrentCompany%3D96139831&amp;emailAddress=&amp;fromSignIn=&amp;trk=public_jobs_find-a-referral-cta"
                                                    data-impression-id="public_jobs_find-a-referral-cta"
                                                    data-tracking-control-name="public_jobs_find-a-referral-cta"
                                                    data-tracking-will-navigate>
                                                    See who you know
                                                </a>
                                            </div>
        
        
        
                                        </div>
        
        
        
        
                                    </div>
                            </section>
        
        
        
                            <!---->
                        </div>
        
        
        
        
        
        
        
        
        
                        <section class="job-alert-redirect-section">
                            <icon class="job-alert-redirect-section__icon"
                                data-delayed-url="https://static.licdn.com/aero-v1/sc/h/dd4yq8pu9gycnw9c7p5uro8qn"></icon>
                            <div class="job-alert-redirect-section__container">
                                <p>
                                    Get notified about new <span class="break-words t-bold">Web Developer</span> jobs in
                                    <strong>Arizona, United States</strong>.
                                </p>
        
                                <a class="job-alert-redirect-section__cta"
                                    href="https://www.linkedin.com/login?emailAddress=&amp;fromSignIn=&amp;session_redirect=https%3A%2F%2Fwww.linkedin.com%2Fjobs%2Fview%2F4304443390&amp;trk=public_jobs_job-alert-guest-redirect-cta"
                                    data-impression-id="public_jobs_job-alert-guest-redirect-cta"
                                    data-tracking-control-name="public_jobs_job-alert-guest-redirect-cta"
                                    data-tracking-will-navigate>
                                    Sign in to create job alert
                                </a>
                            </div>
                        </section>
        
        
                        <!---->
                        <code id="decoratedJobPostingId" style="display: none"><!--"4304443390"--></code>
                        <code id="referenceId" style="display: none"><!--"IL/lyNfhS4uNYQio2FjzAQ=="--></code>
                        <code id="joinUrlWithRedirect" style="display: none"><!--"https://www.linkedin.com/signup/cold-join?source=jobs_registration&session_redirect=https%3A%2F%2Fwww.linkedin.com%2Fjobs%2Fview%2Fweb-developer-at-dataannotation-4304443390&trk=public_jobs_save-job"--></code>
        
        
        
        
        
        
        
        
                        <section class="core-section-container
                my-3 similar-jobs">
                            <!---->
                            <h2 class="core-section-container__title section-title">
                                Similar jobs
                            </h2>
        
                            <!---->
                            <div class="core-section-container__content break-words">
        
        
        
        
        
        
                                <div class="show-more-less">
                                    <!---->
                                    <ul data-max-num-to-show="6" class="show-more-less__list show-more-less__list--hide-after-6"
                                        data-impression-id="public_jobs_similar-jobs_show-more-less">
        
                                        <li>
        
        
        
        
        
        
        
                                            <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-main-card flex flex-wrap py-1.5 pr-2 babybear:pr-0
                
                base-main-card--link
                 main-job-card" data-entity-urn="urn:li:jobPosting:4309682949" data-impression-id="similar-jobs-0"
                                                data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                                data-tracking-id="YUuyLK3vkoqlsgzPkrVjXg==">
        
        
                                                <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                                    href="https://www.linkedin.com/jobs/view/frontend-developer-at-dataannotation-4309682949?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=YUuyLK3vkoqlsgzPkrVjXg%3D%3D"
                                                    data-tracking-control-name="public_jobs_similar-jobs"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
        
                                                    <span class="sr-only">
        
        
                Frontend Developer
              
              
                  </span>
                                                </a>
        
        
        
                                                <img class="inline-block relative
                  
                  w-6 h-6
                  " data-delayed-url="https://media.licdn.com/dms/image/v2/D560BAQGKqLvQGwC3zg/company-logo_100_100/B56ZfRMtH6HUAU-/0/1751561458436/dataannotationtech_logo?e=2147483647&amp;v=beta&amp;t=tW1D6LXbvVVnNgn7S9LDHUSmbWTU7JaGEjyBOihkbSg" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/eojn00s72k70vnw5r0xj92t9e" alt>
        
        
                                                <div class="base-main-card__info self-center ml-1 flex-1 relative break-words papabear:min-w-0 mamabear:min-w-0 babybear:w-full
                    ">
                                                    <!---->
                                                    <h3 class="base-main-card__title line-clamp-1 font-sans text-md font-bold text-color-text overflow-hidden
                      
                      
                      base-main-card__title--link">
        
                                                        Frontend Developer
        
                                                    </h3>
        
        
                                                    <h4 class="base-main-card__subtitle body-text text-color-text overflow-hidden
                        ">
        
                                                        <a class="hidden-nested-link outline-offset-[-1px]"
                                                            href="https://www.linkedin.com/company/dataannotationtech?trk=public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-client-ingraph
                                                            data-tracking-control-name="public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-will-navigate>
                                                            DataAnnotation
                                                        </a>
        
                                                    </h4>
        
                                                    <!---->
                                                    <div
                                                        class="body-text text-color-text-low-emphasis base-main-card__metadata">
        
                                                        <span class="main-job-card__location block mb-0.5 text-md leading-open font-normal text-color-text-low-emphasis">
                    Arizona, United States
                  </span>
        
                                                        <!---->
                                                        <time class="main-job-card__listdate text-color-text-low-emphasis font-normal
                      text-sm leading-open" datetime="2025-11-14">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                            2 weeks ago
        
                                                        </time>
        
                                                        <!---->
                                                    </div>
                                                    <!---->
                                                </div>
        
                                                <!---->
        
                                            </div>
        
        
        
        
                                        </li>
                                        <li>
        
        
        
        
        
        
        
                                            <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-main-card flex flex-wrap py-1.5 pr-2 babybear:pr-0
                
                base-main-card--link
                 main-job-card" data-entity-urn="urn:li:jobPosting:4309695587" data-impression-id="similar-jobs-1"
                                                data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                                data-tracking-id="pQYMHumG90gHAqT/LQgnVA==">
        
        
                                                <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                                    href="https://www.linkedin.com/jobs/view/front-end-engineer-at-dataannotation-4309695587?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=pQYMHumG90gHAqT%2FLQgnVA%3D%3D"
                                                    data-tracking-control-name="public_jobs_similar-jobs"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
        
                                                    <span class="sr-only">
        
        
                Front End Engineer
              
              
                  </span>
                                                </a>
        
        
        
                                                <img class="inline-block relative
                  
                  w-6 h-6
                  " data-delayed-url="https://media.licdn.com/dms/image/v2/D560BAQGKqLvQGwC3zg/company-logo_100_100/B56ZfRMtH6HUAU-/0/1751561458436/dataannotationtech_logo?e=2147483647&amp;v=beta&amp;t=tW1D6LXbvVVnNgn7S9LDHUSmbWTU7JaGEjyBOihkbSg" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/eojn00s72k70vnw5r0xj92t9e" alt>
        
        
                                                <div class="base-main-card__info self-center ml-1 flex-1 relative break-words papabear:min-w-0 mamabear:min-w-0 babybear:w-full
                    ">
                                                    <!---->
                                                    <h3 class="base-main-card__title line-clamp-1 font-sans text-md font-bold text-color-text overflow-hidden
                      
                      
                      base-main-card__title--link">
        
                                                        Front End Engineer
        
                                                    </h3>
        
        
                                                    <h4 class="base-main-card__subtitle body-text text-color-text overflow-hidden
                        ">
        
                                                        <a class="hidden-nested-link outline-offset-[-1px]"
                                                            href="https://www.linkedin.com/company/dataannotationtech?trk=public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-client-ingraph
                                                            data-tracking-control-name="public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-will-navigate>
                                                            DataAnnotation
                                                        </a>
        
                                                    </h4>
        
                                                    <!---->
                                                    <div
                                                        class="body-text text-color-text-low-emphasis base-main-card__metadata">
        
                                                        <span class="main-job-card__location block mb-0.5 text-md leading-open font-normal text-color-text-low-emphasis">
                    Arizona, United States
                  </span>
        
                                                        <!---->
                                                        <time class="main-job-card__listdate text-color-text-low-emphasis font-normal
                      text-sm leading-open" datetime="2025-11-15">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                            2 weeks ago
        
                                                        </time>
        
                                                        <!---->
                                                    </div>
                                                    <!---->
                                                </div>
        
                                                <!---->
        
                                            </div>
        
        
        
        
                                        </li>
                                        <li>
        
        
        
        
        
        
        
                                            <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-main-card flex flex-wrap py-1.5 pr-2 babybear:pr-0
                
                base-main-card--link
                 main-job-card" data-entity-urn="urn:li:jobPosting:4309807216" data-impression-id="similar-jobs-2"
                                                data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                                data-tracking-id="q0NbzOaRqKuhKNlSXkp3Sg==">
        
        
                                                <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                                    href="https://www.linkedin.com/jobs/view/full-stack-developer-at-dataannotation-4309807216?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=q0NbzOaRqKuhKNlSXkp3Sg%3D%3D"
                                                    data-tracking-control-name="public_jobs_similar-jobs"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
        
                                                    <span class="sr-only">
        
        
                Full Stack Developer
              
              
                  </span>
                                                </a>
        
        
        
                                                <img class="inline-block relative
                  
                  w-6 h-6
                  " data-delayed-url="https://media.licdn.com/dms/image/v2/D560BAQGKqLvQGwC3zg/company-logo_100_100/B56ZfRMtH6HUAU-/0/1751561458436/dataannotationtech_logo?e=2147483647&amp;v=beta&amp;t=tW1D6LXbvVVnNgn7S9LDHUSmbWTU7JaGEjyBOihkbSg" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/eojn00s72k70vnw5r0xj92t9e" alt>
        
        
                                                <div class="base-main-card__info self-center ml-1 flex-1 relative break-words papabear:min-w-0 mamabear:min-w-0 babybear:w-full
                    ">
                                                    <!---->
                                                    <h3 class="base-main-card__title line-clamp-1 font-sans text-md font-bold text-color-text overflow-hidden
                      
                      
                      base-main-card__title--link">
        
                                                        Full Stack Developer
        
                                                    </h3>
        
        
                                                    <h4 class="base-main-card__subtitle body-text text-color-text overflow-hidden
                        ">
        
                                                        <a class="hidden-nested-link outline-offset-[-1px]"
                                                            href="https://www.linkedin.com/company/dataannotationtech?trk=public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-client-ingraph
                                                            data-tracking-control-name="public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-will-navigate>
                                                            DataAnnotation
                                                        </a>
        
                                                    </h4>
        
                                                    <!---->
                                                    <div
                                                        class="body-text text-color-text-low-emphasis base-main-card__metadata">
        
                                                        <span class="main-job-card__location block mb-0.5 text-md leading-open font-normal text-color-text-low-emphasis">
                    Arizona, United States
                  </span>
        
                                                        <!---->
                                                        <time class="main-job-card__listdate text-color-text-low-emphasis font-normal
                      text-sm leading-open" datetime="2025-11-15">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                            2 weeks ago
        
                                                        </time>
        
                                                        <!---->
                                                    </div>
                                                    <!---->
                                                </div>
        
                                                <!---->
        
                                            </div>
        
        
        
        
                                        </li>
                                        <li>
        
        
        
        
        
        
        
                                            <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-main-card flex flex-wrap py-1.5 pr-2 babybear:pr-0
                
                base-main-card--link
                 main-job-card" data-entity-urn="urn:li:jobPosting:4309683982" data-impression-id="similar-jobs-3"
                                                data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                                data-tracking-id="fpW0JdFWKD+0Qk72XLRopw==">
        
        
                                                <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                                    href="https://www.linkedin.com/jobs/view/frontend-software-engineer-at-dataannotation-4309683982?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=fpW0JdFWKD%2B0Qk72XLRopw%3D%3D"
                                                    data-tracking-control-name="public_jobs_similar-jobs"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
        
                                                    <span class="sr-only">
        
        
                Frontend Software Engineer
              
              
                  </span>
                                                </a>
        
        
        
                                                <img class="inline-block relative
                  
                  w-6 h-6
                  " data-delayed-url="https://media.licdn.com/dms/image/v2/D560BAQGKqLvQGwC3zg/company-logo_100_100/B56ZfRMtH6HUAU-/0/1751561458436/dataannotationtech_logo?e=2147483647&amp;v=beta&amp;t=tW1D6LXbvVVnNgn7S9LDHUSmbWTU7JaGEjyBOihkbSg" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/eojn00s72k70vnw5r0xj92t9e" alt>
        
        
                                                <div class="base-main-card__info self-center ml-1 flex-1 relative break-words papabear:min-w-0 mamabear:min-w-0 babybear:w-full
                    ">
                                                    <!---->
                                                    <h3 class="base-main-card__title line-clamp-1 font-sans text-md font-bold text-color-text overflow-hidden
                      
                      
                      base-main-card__title--link">
        
                                                        Frontend Software Engineer
        
                                                    </h3>
        
        
                                                    <h4 class="base-main-card__subtitle body-text text-color-text overflow-hidden
                        ">
        
                                                        <a class="hidden-nested-link outline-offset-[-1px]"
                                                            href="https://www.linkedin.com/company/dataannotationtech?trk=public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-client-ingraph
                                                            data-tracking-control-name="public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-will-navigate>
                                                            DataAnnotation
                                                        </a>
        
                                                    </h4>
        
                                                    <!---->
                                                    <div
                                                        class="body-text text-color-text-low-emphasis base-main-card__metadata">
        
                                                        <span class="main-job-card__location block mb-0.5 text-md leading-open font-normal text-color-text-low-emphasis">
                    Arizona, United States
                  </span>
        
                                                        <!---->
                                                        <time class="main-job-card__listdate text-color-text-low-emphasis font-normal
                      text-sm leading-open" datetime="2025-11-14">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                            2 weeks ago
        
                                                        </time>
        
                                                        <!---->
                                                    </div>
                                                    <!---->
                                                </div>
        
                                                <!---->
        
                                            </div>
        
        
        
        
                                        </li>
                                        <li>
        
        
        
        
        
        
        
                                            <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-main-card flex flex-wrap py-1.5 pr-2 babybear:pr-0
                
                base-main-card--link
                 main-job-card" data-entity-urn="urn:li:jobPosting:4338317970" data-impression-id="similar-jobs-4"
                                                data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                                data-tracking-id="sohwuX4Evy2WcE4+8VA5Dw==">
        
        
                                                <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                                    href="https://www.linkedin.com/jobs/view/web-developer-designer-at-dataannotation-4338317970?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=sohwuX4Evy2WcE4%2B8VA5Dw%3D%3D"
                                                    data-tracking-control-name="public_jobs_similar-jobs"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
        
                                                    <span class="sr-only">
        
        
                Web Developer/Designer
              
              
                  </span>
                                                </a>
        
        
        
                                                <img class="inline-block relative
                  
                  w-6 h-6
                  " data-delayed-url="https://media.licdn.com/dms/image/v2/D560BAQGKqLvQGwC3zg/company-logo_100_100/B56ZfRMtH6HUAU-/0/1751561458436/dataannotationtech_logo?e=2147483647&amp;v=beta&amp;t=tW1D6LXbvVVnNgn7S9LDHUSmbWTU7JaGEjyBOihkbSg" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/eojn00s72k70vnw5r0xj92t9e" alt>
        
        
                                                <div class="base-main-card__info self-center ml-1 flex-1 relative break-words papabear:min-w-0 mamabear:min-w-0 babybear:w-full
                    ">
                                                    <!---->
                                                    <h3 class="base-main-card__title line-clamp-1 font-sans text-md font-bold text-color-text overflow-hidden
                      
                      
                      base-main-card__title--link">
        
                                                        Web Developer/Designer
        
                                                    </h3>
        
        
                                                    <h4 class="base-main-card__subtitle body-text text-color-text overflow-hidden
                        ">
        
                                                        <a class="hidden-nested-link outline-offset-[-1px]"
                                                            href="https://www.linkedin.com/company/dataannotationtech?trk=public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-client-ingraph
                                                            data-tracking-control-name="public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-will-navigate>
                                                            DataAnnotation
                                                        </a>
        
                                                    </h4>
        
                                                    <!---->
                                                    <div
                                                        class="body-text text-color-text-low-emphasis base-main-card__metadata">
        
                                                        <span class="main-job-card__location block mb-0.5 text-md leading-open font-normal text-color-text-low-emphasis">
                    Arizona, United States
                  </span>
        
                                                        <span class="main-job-card__salary-info block my-0.5 mx-0">
                    $20.00
                    -
                    $40.00
                  </span>
        
                                                        <time class="main-job-card__listdate text-color-text-low-emphasis font-normal
                      text-sm leading-open" datetime="2025-11-21">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                            1 week ago
        
                                                        </time>
        
                                                        <!---->
                                                    </div>
                                                    <!---->
                                                </div>
        
                                                <!---->
        
                                            </div>
        
        
        
        
                                        </li>
                                        <li>
        
        
        
        
        
        
        
                                            <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-main-card flex flex-wrap py-1.5 pr-2 babybear:pr-0
                
                base-main-card--link
                 main-job-card" data-entity-urn="urn:li:jobPosting:4339074932" data-impression-id="similar-jobs-5"
                                                data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                                data-tracking-id="eKKR+7XslIQrcTjL48MHSA==">
        
        
                                                <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                                    href="https://www.linkedin.com/jobs/view/full-stack-engineer-at-kforce-inc-4339074932?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=eKKR%2B7XslIQrcTjL48MHSA%3D%3D"
                                                    data-tracking-control-name="public_jobs_similar-jobs"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
        
                                                    <span class="sr-only">
        
        
                Full Stack Engineer
              
              
                  </span>
                                                </a>
        
        
        
                                                <img class="inline-block relative
                  
                  w-6 h-6
                  " data-delayed-url="https://media.licdn.com/dms/image/v2/C4D0BAQEtonVHDHqAZQ/company-logo_100_100/company-logo_100_100/0/1639415775313/kforce_logo?e=2147483647&amp;v=beta&amp;t=NL8XuPikJ6Xfi1MKQk9TVePX6KdLB4m5KQFZdiHD8IA" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/eojn00s72k70vnw5r0xj92t9e" alt>
        
        
                                                <div class="base-main-card__info self-center ml-1 flex-1 relative break-words papabear:min-w-0 mamabear:min-w-0 babybear:w-full
                    ">
                                                    <!---->
                                                    <h3 class="base-main-card__title line-clamp-1 font-sans text-md font-bold text-color-text overflow-hidden
                      
                      
                      base-main-card__title--link">
        
                                                        Full Stack Engineer
        
                                                    </h3>
        
        
                                                    <h4 class="base-main-card__subtitle body-text text-color-text overflow-hidden
                        ">
        
                                                        <a class="hidden-nested-link outline-offset-[-1px]"
                                                            href="https://www.linkedin.com/company/kforce?trk=public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-client-ingraph
                                                            data-tracking-control-name="public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-will-navigate>
                                                            Kforce Inc
                                                        </a>
        
                                                    </h4>
        
                                                    <!---->
                                                    <div
                                                        class="body-text text-color-text-low-emphasis base-main-card__metadata">
        
                                                        <span class="main-job-card__location block mb-0.5 text-md leading-open font-normal text-color-text-low-emphasis">
                    Phoenix, AZ
                  </span>
        
                                                        <span class="main-job-card__salary-info block my-0.5 mx-0">
                    $65.00
                    -
                    $74.00
                  </span>
        
                                                        <time class="main-job-card__listdate text-color-text-low-emphasis font-normal
                      text-sm leading-open" datetime="2025-11-26">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                            5 days ago
        
                                                        </time>
        
                                                        <!---->
                                                    </div>
                                                    <!---->
                                                </div>
        
                                                <!---->
        
                                            </div>
        
        
        
        
                                        </li>
                                        <li>
        
        
        
        
        
        
        
                                            <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-main-card flex flex-wrap py-1.5 pr-2 babybear:pr-0
                
                base-main-card--link
                 main-job-card" data-entity-urn="urn:li:jobPosting:4309693962" data-impression-id="similar-jobs-6"
                                                data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                                data-tracking-id="U9PHOkqD1H9SbB2hXX2G/A==">
        
        
                                                <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                                    href="https://www.linkedin.com/jobs/view/full-stack-engineer-at-dataannotation-4309693962?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=U9PHOkqD1H9SbB2hXX2G%2FA%3D%3D"
                                                    data-tracking-control-name="public_jobs_similar-jobs"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
        
                                                    <span class="sr-only">
        
        
                Full Stack Engineer
              
              
                  </span>
                                                </a>
        
        
        
                                                <img class="inline-block relative
                  
                  w-6 h-6
                  " data-delayed-url="https://media.licdn.com/dms/image/v2/D560BAQGKqLvQGwC3zg/company-logo_100_100/B56ZfRMtH6HUAU-/0/1751561458436/dataannotationtech_logo?e=2147483647&amp;v=beta&amp;t=tW1D6LXbvVVnNgn7S9LDHUSmbWTU7JaGEjyBOihkbSg" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/eojn00s72k70vnw5r0xj92t9e" alt>
        
        
                                                <div class="base-main-card__info self-center ml-1 flex-1 relative break-words papabear:min-w-0 mamabear:min-w-0 babybear:w-full
                    ">
                                                    <!---->
                                                    <h3 class="base-main-card__title line-clamp-1 font-sans text-md font-bold text-color-text overflow-hidden
                      
                      
                      base-main-card__title--link">
        
                                                        Full Stack Engineer
        
                                                    </h3>
        
        
                                                    <h4 class="base-main-card__subtitle body-text text-color-text overflow-hidden
                        ">
        
                                                        <a class="hidden-nested-link outline-offset-[-1px]"
                                                            href="https://www.linkedin.com/company/dataannotationtech?trk=public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-client-ingraph
                                                            data-tracking-control-name="public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-will-navigate>
                                                            DataAnnotation
                                                        </a>
        
                                                    </h4>
        
                                                    <!---->
                                                    <div
                                                        class="body-text text-color-text-low-emphasis base-main-card__metadata">
        
                                                        <span class="main-job-card__location block mb-0.5 text-md leading-open font-normal text-color-text-low-emphasis">
                    Arizona, United States
                  </span>
        
                                                        <!---->
                                                        <time class="main-job-card__listdate text-color-text-low-emphasis font-normal
                      text-sm leading-open" datetime="2025-11-14">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                            2 weeks ago
        
                                                        </time>
        
                                                        <!---->
                                                    </div>
                                                    <!---->
                                                </div>
        
                                                <!---->
        
                                            </div>
        
        
        
        
                                        </li>
                                        <li>
        
        
        
        
        
        
        
                                            <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-main-card flex flex-wrap py-1.5 pr-2 babybear:pr-0
                
                base-main-card--link
                 main-job-card" data-entity-urn="urn:li:jobPosting:4338420487" data-impression-id="similar-jobs-7"
                                                data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                                data-tracking-id="VGXzJetJocVOmStyfz+yug==">
        
        
                                                <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                                    href="https://www.linkedin.com/jobs/view/full-stack-engineer-at-talent-groups-4338420487?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=VGXzJetJocVOmStyfz%2Byug%3D%3D"
                                                    data-tracking-control-name="public_jobs_similar-jobs"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
        
                                                    <span class="sr-only">
        
        
                Full Stack Engineer
              
              
                  </span>
                                                </a>
        
        
        
                                                <img class="inline-block relative
                  
                  w-6 h-6
                  " data-delayed-url="https://media.licdn.com/dms/image/v2/D4E0BAQGS3TP5aPm3XQ/company-logo_100_100/company-logo_100_100/0/1695120243789/talentgroup_staffing_logo?e=2147483647&amp;v=beta&amp;t=U04vwxCyhLtoWJ-7IuusPt1-Q-QmDAcKJsNA-VFMr_U" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/eojn00s72k70vnw5r0xj92t9e" alt>
        
        
                                                <div class="base-main-card__info self-center ml-1 flex-1 relative break-words papabear:min-w-0 mamabear:min-w-0 babybear:w-full
                    ">
                                                    <!---->
                                                    <h3 class="base-main-card__title line-clamp-1 font-sans text-md font-bold text-color-text overflow-hidden
                      
                      
                      base-main-card__title--link">
        
                                                        Full Stack Engineer
        
                                                    </h3>
        
        
                                                    <h4 class="base-main-card__subtitle body-text text-color-text overflow-hidden
                        ">
        
                                                        <a class="hidden-nested-link outline-offset-[-1px]"
                                                            href="https://www.linkedin.com/company/talentgroups-connections?trk=public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-client-ingraph
                                                            data-tracking-control-name="public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-will-navigate>
                                                            Talent Groups
                                                        </a>
        
                                                    </h4>
        
                                                    <!---->
                                                    <div
                                                        class="body-text text-color-text-low-emphasis base-main-card__metadata">
        
                                                        <span class="main-job-card__location block mb-0.5 text-md leading-open font-normal text-color-text-low-emphasis">
                    Phoenix, AZ
                  </span>
        
                                                        <span class="main-job-card__salary-info block my-0.5 mx-0">
                    $60.00
                    -
                    $80.00
                  </span>
        
                                                        <time class="main-job-card__listdate text-color-text-low-emphasis font-normal
                      text-sm leading-open" datetime="2025-11-20">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                            1 week ago
        
                                                        </time>
        
                                                        <!---->
                                                    </div>
                                                    <!---->
                                                </div>
        
                                                <!---->
        
                                            </div>
        
        
        
        
                                        </li>
                                        <li>
        
        
        
        
        
        
        
                                            <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-main-card flex flex-wrap py-1.5 pr-2 babybear:pr-0
                
                base-main-card--link
                 main-job-card" data-entity-urn="urn:li:jobPosting:4309699524" data-impression-id="similar-jobs-8"
                                                data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                                data-tracking-id="t5BJQDY3yJhWDisZorygyQ==">
        
        
                                                <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                                    href="https://www.linkedin.com/jobs/view/full-stack-developer-ux-ui-at-dataannotation-4309699524?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=t5BJQDY3yJhWDisZorygyQ%3D%3D"
                                                    data-tracking-control-name="public_jobs_similar-jobs"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
        
                                                    <span class="sr-only">
        
        
                Full Stack Developer (UX/UI)
              
              
                  </span>
                                                </a>
        
        
        
                                                <img class="inline-block relative
                  
                  w-6 h-6
                  " data-delayed-url="https://media.licdn.com/dms/image/v2/D560BAQGKqLvQGwC3zg/company-logo_100_100/B56ZfRMtH6HUAU-/0/1751561458436/dataannotationtech_logo?e=2147483647&amp;v=beta&amp;t=tW1D6LXbvVVnNgn7S9LDHUSmbWTU7JaGEjyBOihkbSg" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/eojn00s72k70vnw5r0xj92t9e" alt>
        
        
                                                <div class="base-main-card__info self-center ml-1 flex-1 relative break-words papabear:min-w-0 mamabear:min-w-0 babybear:w-full
                    ">
                                                    <!---->
                                                    <h3 class="base-main-card__title line-clamp-1 font-sans text-md font-bold text-color-text overflow-hidden
                      
                      
                      base-main-card__title--link">
        
                                                        Full Stack Developer (UX/UI)
        
                                                    </h3>
        
        
                                                    <h4 class="base-main-card__subtitle body-text text-color-text overflow-hidden
                        ">
        
                                                        <a class="hidden-nested-link outline-offset-[-1px]"
                                                            href="https://www.linkedin.com/company/dataannotationtech?trk=public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-client-ingraph
                                                            data-tracking-control-name="public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-will-navigate>
                                                            DataAnnotation
                                                        </a>
        
                                                    </h4>
        
                                                    <!---->
                                                    <div
                                                        class="body-text text-color-text-low-emphasis base-main-card__metadata">
        
                                                        <span class="main-job-card__location block mb-0.5 text-md leading-open font-normal text-color-text-low-emphasis">
                    Arizona, United States
                  </span>
        
                                                        <!---->
                                                        <time class="main-job-card__listdate text-color-text-low-emphasis font-normal
                      text-sm leading-open" datetime="2025-11-14">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                            2 weeks ago
        
                                                        </time>
        
                                                        <!---->
                                                    </div>
                                                    <!---->
                                                </div>
        
                                                <!---->
        
                                            </div>
        
        
        
        
                                        </li>
                                        <li>
        
        
        
        
        
        
        
                                            <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-main-card flex flex-wrap py-1.5 pr-2 babybear:pr-0
                
                base-main-card--link
                 main-job-card" data-entity-urn="urn:li:jobPosting:4298240378" data-impression-id="similar-jobs-9"
                                                data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                                data-tracking-id="GzTAUSdov7ORKevsSBq1Gw==">
        
        
                                                <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                                    href="https://www.linkedin.com/jobs/view/senior-fullstack-engineer-at-prepass-4298240378?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=GzTAUSdov7ORKevsSBq1Gw%3D%3D"
                                                    data-tracking-control-name="public_jobs_similar-jobs"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
        
                                                    <span class="sr-only">
        
        
                Senior Fullstack Engineer
              
              
                  </span>
                                                </a>
        
        
        
                                                <img class="inline-block relative
                  
                  w-6 h-6
                  " data-delayed-url="https://media.licdn.com/dms/image/v2/D560BAQFJJIbbFTYnbA/company-logo_100_100/company-logo_100_100/0/1728430900359/prepass_llc_logo?e=2147483647&amp;v=beta&amp;t=PhZ1rpzlPZgZX6AB2GTCbU86RVUl6UAgvDxMDJDlCo0" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/eojn00s72k70vnw5r0xj92t9e" alt>
        
        
                                                <div class="base-main-card__info self-center ml-1 flex-1 relative break-words papabear:min-w-0 mamabear:min-w-0 babybear:w-full
                    ">
                                                    <!---->
                                                    <h3 class="base-main-card__title line-clamp-1 font-sans text-md font-bold text-color-text overflow-hidden
                      
                      
                      base-main-card__title--link">
        
                                                        Senior Fullstack Engineer
        
                                                    </h3>
        
        
                                                    <h4 class="base-main-card__subtitle body-text text-color-text overflow-hidden
                        ">
        
                                                        <a class="hidden-nested-link outline-offset-[-1px]"
                                                            href="https://www.linkedin.com/company/prepass-llc?trk=public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-client-ingraph
                                                            data-tracking-control-name="public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-will-navigate>
                                                            PrePass
                                                        </a>
        
                                                    </h4>
        
                                                    <!---->
                                                    <div
                                                        class="body-text text-color-text-low-emphasis base-main-card__metadata">
        
                                                        <span class="main-job-card__location block mb-0.5 text-md leading-open font-normal text-color-text-low-emphasis">
                    Phoenix, AZ
                  </span>
        
                                                        <!---->
                                                        <time class="main-job-card__listdate text-color-text-low-emphasis font-normal
                      text-sm leading-open" datetime="2025-11-12">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                            2 weeks ago
        
                                                        </time>
        
                                                        <!---->
                                                    </div>
                                                    <!---->
                                                </div>
        
                                                <!---->
        
                                            </div>
        
        
        
        
                                        </li>
                                        <li>
        
        
        
        
        
        
        
                                            <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-main-card flex flex-wrap py-1.5 pr-2 babybear:pr-0
                
                base-main-card--link
                 main-job-card" data-entity-urn="urn:li:jobPosting:4339134860" data-impression-id="similar-jobs-10"
                                                data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                                data-tracking-id="v3Xtu69ZZuYJxoh6+eEoBA==">
        
        
                                                <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                                    href="https://www.linkedin.com/jobs/view/front-end-design-engineer-at-kforce-inc-4339134860?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=v3Xtu69ZZuYJxoh6%2BeEoBA%3D%3D"
                                                    data-tracking-control-name="public_jobs_similar-jobs"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
        
                                                    <span class="sr-only">
        
        
                Front-End Design Engineer
              
              
                  </span>
                                                </a>
        
        
        
                                                <img class="inline-block relative
                  
                  w-6 h-6
                  " data-delayed-url="https://media.licdn.com/dms/image/v2/C4D0BAQEtonVHDHqAZQ/company-logo_100_100/company-logo_100_100/0/1639415775313/kforce_logo?e=2147483647&amp;v=beta&amp;t=NL8XuPikJ6Xfi1MKQk9TVePX6KdLB4m5KQFZdiHD8IA" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/eojn00s72k70vnw5r0xj92t9e" alt>
        
        
                                                <div class="base-main-card__info self-center ml-1 flex-1 relative break-words papabear:min-w-0 mamabear:min-w-0 babybear:w-full
                    ">
                                                    <!---->
                                                    <h3 class="base-main-card__title line-clamp-1 font-sans text-md font-bold text-color-text overflow-hidden
                      
                      
                      base-main-card__title--link">
        
                                                        Front-End Design Engineer
        
                                                    </h3>
        
        
                                                    <h4 class="base-main-card__subtitle body-text text-color-text overflow-hidden
                        ">
        
                                                        <a class="hidden-nested-link outline-offset-[-1px]"
                                                            href="https://www.linkedin.com/company/kforce?trk=public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-client-ingraph
                                                            data-tracking-control-name="public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-will-navigate>
                                                            Kforce Inc
                                                        </a>
        
                                                    </h4>
        
                                                    <!---->
                                                    <div
                                                        class="body-text text-color-text-low-emphasis base-main-card__metadata">
        
                                                        <span class="main-job-card__location block mb-0.5 text-md leading-open font-normal text-color-text-low-emphasis">
                    Mesa, AZ
                  </span>
        
                                                        <span class="main-job-card__salary-info block my-0.5 mx-0">
                    $50.00
                    -
                    $60.00
                  </span>
        
                                                        <time class="main-job-card__listdate text-color-text-low-emphasis font-normal
                      text-sm leading-open" datetime="2025-11-26">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                            5 days ago
        
                                                        </time>
        
                                                        <!---->
                                                    </div>
                                                    <!---->
                                                </div>
        
                                                <!---->
        
                                            </div>
        
        
        
        
                                        </li>
                                        <li>
        
        
        
        
        
        
        
                                            <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-main-card flex flex-wrap py-1.5 pr-2 babybear:pr-0
                
                base-main-card--link
                 main-job-card" data-entity-urn="urn:li:jobPosting:4338427652" data-impression-id="similar-jobs-11"
                                                data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                                data-tracking-id="MU5jy9Z/QyXtesfX3cGEmQ==">
        
        
                                                <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                                    href="https://www.linkedin.com/jobs/view/front-end-web-designer-at-dataannotation-4338427652?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=MU5jy9Z%2FQyXtesfX3cGEmQ%3D%3D"
                                                    data-tracking-control-name="public_jobs_similar-jobs"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
        
                                                    <span class="sr-only">
        
        
                Front-End Web Designer
              
              
                  </span>
                                                </a>
        
        
        
                                                <img class="inline-block relative
                  
                  w-6 h-6
                  " data-delayed-url="https://media.licdn.com/dms/image/v2/D560BAQGKqLvQGwC3zg/company-logo_100_100/B56ZfRMtH6HUAU-/0/1751561458436/dataannotationtech_logo?e=2147483647&amp;v=beta&amp;t=tW1D6LXbvVVnNgn7S9LDHUSmbWTU7JaGEjyBOihkbSg" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/eojn00s72k70vnw5r0xj92t9e" alt>
        
        
                                                <div class="base-main-card__info self-center ml-1 flex-1 relative break-words papabear:min-w-0 mamabear:min-w-0 babybear:w-full
                    ">
                                                    <!---->
                                                    <h3 class="base-main-card__title line-clamp-1 font-sans text-md font-bold text-color-text overflow-hidden
                      
                      
                      base-main-card__title--link">
        
                                                        Front-End Web Designer
        
                                                    </h3>
        
        
                                                    <h4 class="base-main-card__subtitle body-text text-color-text overflow-hidden
                        ">
        
                                                        <a class="hidden-nested-link outline-offset-[-1px]"
                                                            href="https://www.linkedin.com/company/dataannotationtech?trk=public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-client-ingraph
                                                            data-tracking-control-name="public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-will-navigate>
                                                            DataAnnotation
                                                        </a>
        
                                                    </h4>
        
                                                    <!---->
                                                    <div
                                                        class="body-text text-color-text-low-emphasis base-main-card__metadata">
        
                                                        <span class="main-job-card__location block mb-0.5 text-md leading-open font-normal text-color-text-low-emphasis">
                    Arizona, United States
                  </span>
        
                                                        <span class="main-job-card__salary-info block my-0.5 mx-0">
                    $20.00
                    -
                    $40.00
                  </span>
        
                                                        <time class="main-job-card__listdate text-color-text-low-emphasis font-normal
                      text-sm leading-open" datetime="2025-11-21">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                            1 week ago
        
                                                        </time>
        
                                                        <!---->
                                                    </div>
                                                    <!---->
                                                </div>
        
                                                <!---->
        
                                            </div>
        
        
        
        
                                        </li>
                                        <li>
        
        
        
        
        
        
        
                                            <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-main-card flex flex-wrap py-1.5 pr-2 babybear:pr-0
                
                base-main-card--link
                 main-job-card" data-entity-urn="urn:li:jobPosting:4309690714" data-impression-id="similar-jobs-12"
                                                data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                                data-tracking-id="FpMQLwzGMKSDKzqGgw2WCA==">
        
        
                                                <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                                    href="https://www.linkedin.com/jobs/view/full-stack-developer-ux-ui-at-dataannotation-4309690714?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=FpMQLwzGMKSDKzqGgw2WCA%3D%3D"
                                                    data-tracking-control-name="public_jobs_similar-jobs"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
        
                                                    <span class="sr-only">
        
        
                Full Stack Developer (UX/UI)
              
              
                  </span>
                                                </a>
        
        
        
                                                <img class="inline-block relative
                  
                  w-6 h-6
                  " data-delayed-url="https://media.licdn.com/dms/image/v2/D560BAQGKqLvQGwC3zg/company-logo_100_100/B56ZfRMtH6HUAU-/0/1751561458436/dataannotationtech_logo?e=2147483647&amp;v=beta&amp;t=tW1D6LXbvVVnNgn7S9LDHUSmbWTU7JaGEjyBOihkbSg" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/eojn00s72k70vnw5r0xj92t9e" alt>
        
        
                                                <div class="base-main-card__info self-center ml-1 flex-1 relative break-words papabear:min-w-0 mamabear:min-w-0 babybear:w-full
                    ">
                                                    <!---->
                                                    <h3 class="base-main-card__title line-clamp-1 font-sans text-md font-bold text-color-text overflow-hidden
                      
                      
                      base-main-card__title--link">
        
                                                        Full Stack Developer (UX/UI)
        
                                                    </h3>
        
        
                                                    <h4 class="base-main-card__subtitle body-text text-color-text overflow-hidden
                        ">
        
                                                        <a class="hidden-nested-link outline-offset-[-1px]"
                                                            href="https://www.linkedin.com/company/dataannotationtech?trk=public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-client-ingraph
                                                            data-tracking-control-name="public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-will-navigate>
                                                            DataAnnotation
                                                        </a>
        
                                                    </h4>
        
                                                    <!---->
                                                    <div
                                                        class="body-text text-color-text-low-emphasis base-main-card__metadata">
        
                                                        <span class="main-job-card__location block mb-0.5 text-md leading-open font-normal text-color-text-low-emphasis">
                    Arizona, United States
                  </span>
        
                                                        <!---->
                                                        <time class="main-job-card__listdate text-color-text-low-emphasis font-normal
                      text-sm leading-open" datetime="2025-11-14">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                            2 weeks ago
        
                                                        </time>
        
                                                        <!---->
                                                    </div>
                                                    <!---->
                                                </div>
        
                                                <!---->
        
                                            </div>
        
        
        
        
                                        </li>
                                        <li>
        
        
        
        
        
        
        
                                            <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-main-card flex flex-wrap py-1.5 pr-2 babybear:pr-0
                
                base-main-card--link
                 main-job-card" data-entity-urn="urn:li:jobPosting:4305633863" data-impression-id="similar-jobs-13"
                                                data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                                data-tracking-id="tbj3+En+Ktyhfd3V6Ryqdg==">
        
        
                                                <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                                    href="https://www.linkedin.com/jobs/view/principal-front-end-engineer-remote-at-silicon-valley-bank-4305633863?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=tbj3%2BEn%2BKtyhfd3V6Ryqdg%3D%3D"
                                                    data-tracking-control-name="public_jobs_similar-jobs"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
        
                                                    <span class="sr-only">
        
        
                Principal Front-End Engineer (Remote)
              
              
                  </span>
                                                </a>
        
        
        
                                                <img class="inline-block relative
                  
                  w-6 h-6
                  " data-delayed-url="https://media.licdn.com/dms/image/v2/C560BAQGrJpbnJBKLIQ/company-logo_100_100/company-logo_100_100/0/1650317722424/silicon_valley_bank_logo?e=2147483647&amp;v=beta&amp;t=vSpZzUcgzVjUug61_3Ncx0MKAciZ394FDpXKK_TpnFw" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/eojn00s72k70vnw5r0xj92t9e" alt>
        
        
                                                <div class="base-main-card__info self-center ml-1 flex-1 relative break-words papabear:min-w-0 mamabear:min-w-0 babybear:w-full
                    ">
                                                    <!---->
                                                    <h3 class="base-main-card__title line-clamp-1 font-sans text-md font-bold text-color-text overflow-hidden
                      
                      
                      base-main-card__title--link">
        
                                                        Principal Front-End Engineer (Remote)
        
                                                    </h3>
        
        
                                                    <h4 class="base-main-card__subtitle body-text text-color-text overflow-hidden
                        ">
        
                                                        <a class="hidden-nested-link outline-offset-[-1px]"
                                                            href="https://www.linkedin.com/company/silicon-valley-bank?trk=public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-client-ingraph
                                                            data-tracking-control-name="public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-will-navigate>
                                                            Silicon Valley Bank
                                                        </a>
        
                                                    </h4>
        
                                                    <!---->
                                                    <div
                                                        class="body-text text-color-text-low-emphasis base-main-card__metadata">
        
                                                        <span class="main-job-card__location block mb-0.5 text-md leading-open font-normal text-color-text-low-emphasis">
                    Arizona, United States
                  </span>
        
                                                        <!---->
                                                        <time class="main-job-card__listdate text-color-text-low-emphasis font-normal
                      text-sm leading-open" datetime="2025-11-28">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                            3 days ago
        
                                                        </time>
        
                                                        <!---->
                                                    </div>
                                                    <!---->
                                                </div>
        
                                                <!---->
        
                                            </div>
        
        
        
        
                                        </li>
                                        <li>
        
        
        
        
        
        
        
                                            <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-main-card flex flex-wrap py-1.5 pr-2 babybear:pr-0
                
                base-main-card--link
                 main-job-card" data-entity-urn="urn:li:jobPosting:4309685958" data-impression-id="similar-jobs-14"
                                                data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                                data-tracking-id="dB5ajLvRucf6LkTyyNiJcA==">
        
        
                                                <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                                    href="https://www.linkedin.com/jobs/view/full-stack-developer-ux-ui-at-dataannotation-4309685958?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=dB5ajLvRucf6LkTyyNiJcA%3D%3D"
                                                    data-tracking-control-name="public_jobs_similar-jobs"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
        
                                                    <span class="sr-only">
        
        
                Full Stack Developer (UX/UI)
              
              
                  </span>
                                                </a>
        
        
        
                                                <img class="inline-block relative
                  
                  w-6 h-6
                  " data-delayed-url="https://media.licdn.com/dms/image/v2/D560BAQGKqLvQGwC3zg/company-logo_100_100/B56ZfRMtH6HUAU-/0/1751561458436/dataannotationtech_logo?e=2147483647&amp;v=beta&amp;t=tW1D6LXbvVVnNgn7S9LDHUSmbWTU7JaGEjyBOihkbSg" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/eojn00s72k70vnw5r0xj92t9e" alt>
        
        
                                                <div class="base-main-card__info self-center ml-1 flex-1 relative break-words papabear:min-w-0 mamabear:min-w-0 babybear:w-full
                    ">
                                                    <!---->
                                                    <h3 class="base-main-card__title line-clamp-1 font-sans text-md font-bold text-color-text overflow-hidden
                      
                      
                      base-main-card__title--link">
        
                                                        Full Stack Developer (UX/UI)
        
                                                    </h3>
        
        
                                                    <h4 class="base-main-card__subtitle body-text text-color-text overflow-hidden
                        ">
        
                                                        <a class="hidden-nested-link outline-offset-[-1px]"
                                                            href="https://www.linkedin.com/company/dataannotationtech?trk=public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-client-ingraph
                                                            data-tracking-control-name="public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-will-navigate>
                                                            DataAnnotation
                                                        </a>
        
                                                    </h4>
        
                                                    <!---->
                                                    <div
                                                        class="body-text text-color-text-low-emphasis base-main-card__metadata">
        
                                                        <span class="main-job-card__location block mb-0.5 text-md leading-open font-normal text-color-text-low-emphasis">
                    Arizona, United States
                  </span>
        
                                                        <!---->
                                                        <time class="main-job-card__listdate text-color-text-low-emphasis font-normal
                      text-sm leading-open" datetime="2025-11-14">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                            2 weeks ago
        
                                                        </time>
        
                                                        <!---->
                                                    </div>
                                                    <!---->
                                                </div>
        
                                                <!---->
        
                                            </div>
        
        
        
        
                                        </li>
                                        <li>
        
        
        
        
        
        
        
                                            <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-main-card flex flex-wrap py-1.5 pr-2 babybear:pr-0
                
                base-main-card--link
                 main-job-card" data-entity-urn="urn:li:jobPosting:4284903589" data-impression-id="similar-jobs-15"
                                                data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                                data-tracking-id="Cuan43drzxCQyXps2Ps2kg==">
        
        
                                                <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                                    href="https://www.linkedin.com/jobs/view/web-frontend-engineer-js-css-react-flutter-at-canonical-4284903589?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=Cuan43drzxCQyXps2Ps2kg%3D%3D"
                                                    data-tracking-control-name="public_jobs_similar-jobs"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
        
                                                    <span class="sr-only">
        
        
                Web Frontend Engineer - JS, CSS, React, Flutter
              
              
                  </span>
                                                </a>
        
        
        
                                                <img class="inline-block relative
                  
                  w-6 h-6
                  " data-delayed-url="https://media.licdn.com/dms/image/v2/C560BAQEbIYAkAURcYw/company-logo_100_100/company-logo_100_100/0/1650566107463/canonical_logo?e=2147483647&amp;v=beta&amp;t=17jhZvUOD-0vAJw3nIGnkBiYtBbXfEriIhIo6TfDmzc" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/eojn00s72k70vnw5r0xj92t9e" alt>
        
        
                                                <div class="base-main-card__info self-center ml-1 flex-1 relative break-words papabear:min-w-0 mamabear:min-w-0 babybear:w-full
                    ">
                                                    <!---->
                                                    <h3 class="base-main-card__title line-clamp-1 font-sans text-md font-bold text-color-text overflow-hidden
                      
                      
                      base-main-card__title--link">
        
                                                        Web Frontend Engineer - JS, CSS, React, Flutter
        
                                                    </h3>
        
        
                                                    <h4 class="base-main-card__subtitle body-text text-color-text overflow-hidden
                        ">
        
                                                        <a class="hidden-nested-link outline-offset-[-1px]"
                                                            href="https://uk.linkedin.com/company/canonical?trk=public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-client-ingraph
                                                            data-tracking-control-name="public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-will-navigate>
                                                            Canonical
                                                        </a>
        
                                                    </h4>
        
                                                    <!---->
                                                    <div
                                                        class="body-text text-color-text-low-emphasis base-main-card__metadata">
        
                                                        <span class="main-job-card__location block mb-0.5 text-md leading-open font-normal text-color-text-low-emphasis">
                    Phoenix, AZ
                  </span>
        
                                                        <!---->
                                                        <time class="main-job-card__listdate text-color-text-low-emphasis font-normal
                      text-sm leading-open" datetime="2025-08-14">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                            3 months ago
        
                                                        </time>
        
                                                        <!---->
                                                    </div>
                                                    <!---->
                                                </div>
        
                                                <!---->
        
                                            </div>
        
        
        
        
                                        </li>
                                        <li>
        
        
        
        
        
        
        
                                            <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-main-card flex flex-wrap py-1.5 pr-2 babybear:pr-0
                
                base-main-card--link
                 main-job-card" data-entity-urn="urn:li:jobPosting:4284905573" data-impression-id="similar-jobs-16"
                                                data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                                data-tracking-id="vc/ua/TY/u/iTtpfBsQGrg==">
        
        
                                                <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                                    href="https://www.linkedin.com/jobs/view/web-frontend-engineer-js-css-react-flutter-at-canonical-4284905573?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=vc%2Fua%2FTY%2Fu%2FiTtpfBsQGrg%3D%3D"
                                                    data-tracking-control-name="public_jobs_similar-jobs"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
        
                                                    <span class="sr-only">
        
        
                Web Frontend Engineer - JS, CSS, React, Flutter
              
              
                  </span>
                                                </a>
        
        
        
                                                <img class="inline-block relative
                  
                  w-6 h-6
                  " data-delayed-url="https://media.licdn.com/dms/image/v2/C560BAQEbIYAkAURcYw/company-logo_100_100/company-logo_100_100/0/1650566107463/canonical_logo?e=2147483647&amp;v=beta&amp;t=17jhZvUOD-0vAJw3nIGnkBiYtBbXfEriIhIo6TfDmzc" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/eojn00s72k70vnw5r0xj92t9e" alt>
        
        
                                                <div class="base-main-card__info self-center ml-1 flex-1 relative break-words papabear:min-w-0 mamabear:min-w-0 babybear:w-full
                    ">
                                                    <!---->
                                                    <h3 class="base-main-card__title line-clamp-1 font-sans text-md font-bold text-color-text overflow-hidden
                      
                      
                      base-main-card__title--link">
        
                                                        Web Frontend Engineer - JS, CSS, React, Flutter
        
                                                    </h3>
        
        
                                                    <h4 class="base-main-card__subtitle body-text text-color-text overflow-hidden
                        ">
        
                                                        <a class="hidden-nested-link outline-offset-[-1px]"
                                                            href="https://uk.linkedin.com/company/canonical?trk=public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-client-ingraph
                                                            data-tracking-control-name="public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-will-navigate>
                                                            Canonical
                                                        </a>
        
                                                    </h4>
        
                                                    <!---->
                                                    <div
                                                        class="body-text text-color-text-low-emphasis base-main-card__metadata">
        
                                                        <span class="main-job-card__location block mb-0.5 text-md leading-open font-normal text-color-text-low-emphasis">
                    Tucson, AZ
                  </span>
        
                                                        <!---->
                                                        <time class="main-job-card__listdate text-color-text-low-emphasis font-normal
                      text-sm leading-open" datetime="2025-08-14">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                            3 months ago
        
                                                        </time>
        
                                                        <!---->
                                                    </div>
                                                    <!---->
                                                </div>
        
                                                <!---->
        
                                            </div>
        
        
        
        
                                        </li>
                                        <li>
        
        
        
        
        
        
        
                                            <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-main-card flex flex-wrap py-1.5 pr-2 babybear:pr-0
                
                base-main-card--link
                 main-job-card" data-entity-urn="urn:li:jobPosting:4275831114" data-impression-id="similar-jobs-17"
                                                data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                                data-tracking-id="5igIRHMqk8+CMHKgglGQBw==">
        
        
                                                <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                                    href="https://www.linkedin.com/jobs/view/senior-software-engineer-full-stack-at-rxvantage-4275831114?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=5igIRHMqk8%2BCMHKgglGQBw%3D%3D"
                                                    data-tracking-control-name="public_jobs_similar-jobs"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
        
                                                    <span class="sr-only">
        
        
                Senior Software Engineer, Full-Stack
              
              
                  </span>
                                                </a>
        
        
        
                                                <img class="inline-block relative
                  
                  w-6 h-6
                  " data-delayed-url="https://media.licdn.com/dms/image/v2/D4E0BAQFfoh0TN4oeLw/company-logo_100_100/B4EZgtgNmIGcAU-/0/1753110076123/rxvantage_logo?e=2147483647&amp;v=beta&amp;t=iTiHlt1yTPcgiawzG7DSW4tspRmGvH485SbGHXang1I" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/eojn00s72k70vnw5r0xj92t9e" alt>
        
        
                                                <div class="base-main-card__info self-center ml-1 flex-1 relative break-words papabear:min-w-0 mamabear:min-w-0 babybear:w-full
                    ">
                                                    <!---->
                                                    <h3 class="base-main-card__title line-clamp-1 font-sans text-md font-bold text-color-text overflow-hidden
                      
                      
                      base-main-card__title--link">
        
                                                        Senior Software Engineer, Full-Stack
        
                                                    </h3>
        
        
                                                    <h4 class="base-main-card__subtitle body-text text-color-text overflow-hidden
                        ">
        
                                                        <a class="hidden-nested-link outline-offset-[-1px]"
                                                            href="https://www.linkedin.com/company/rxvantage?trk=public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-client-ingraph
                                                            data-tracking-control-name="public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-will-navigate>
                                                            RxVantage
                                                        </a>
        
                                                    </h4>
        
                                                    <!---->
                                                    <div
                                                        class="body-text text-color-text-low-emphasis base-main-card__metadata">
        
                                                        <span class="main-job-card__location block mb-0.5 text-md leading-open font-normal text-color-text-low-emphasis">
                    Phoenix, AZ
                  </span>
        
                                                        <!---->
                                                        <time class="main-job-card__listdate text-color-text-low-emphasis font-normal
                      text-sm leading-open" datetime="2025-07-26">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                            4 months ago
        
                                                        </time>
        
                                                        <!---->
                                                    </div>
                                                    <!---->
                                                </div>
        
                                                <!---->
        
                                            </div>
        
        
        
        
                                        </li>
                                        <li>
        
        
        
        
        
        
        
                                            <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-main-card flex flex-wrap py-1.5 pr-2 babybear:pr-0
                
                base-main-card--link
                 main-job-card" data-entity-urn="urn:li:jobPosting:4305649334" data-impression-id="similar-jobs-18"
                                                data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                                data-tracking-id="92rB12uCCFMN+BPlXzgUMg==">
        
        
                                                <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                                    href="https://www.linkedin.com/jobs/view/principal-front-end-engineer-remote-at-silicon-valley-bank-4305649334?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=92rB12uCCFMN%2BBPlXzgUMg%3D%3D"
                                                    data-tracking-control-name="public_jobs_similar-jobs"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
        
                                                    <span class="sr-only">
        
        
                Principal Front-End Engineer (Remote)
              
              
                  </span>
                                                </a>
        
        
        
                                                <img class="inline-block relative
                  
                  w-6 h-6
                  " data-delayed-url="https://media.licdn.com/dms/image/v2/C560BAQGrJpbnJBKLIQ/company-logo_100_100/company-logo_100_100/0/1650317722424/silicon_valley_bank_logo?e=2147483647&amp;v=beta&amp;t=vSpZzUcgzVjUug61_3Ncx0MKAciZ394FDpXKK_TpnFw" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/eojn00s72k70vnw5r0xj92t9e" alt>
        
        
                                                <div class="base-main-card__info self-center ml-1 flex-1 relative break-words papabear:min-w-0 mamabear:min-w-0 babybear:w-full
                    ">
                                                    <!---->
                                                    <h3 class="base-main-card__title line-clamp-1 font-sans text-md font-bold text-color-text overflow-hidden
                      
                      
                      base-main-card__title--link">
        
                                                        Principal Front-End Engineer (Remote)
        
                                                    </h3>
        
        
                                                    <h4 class="base-main-card__subtitle body-text text-color-text overflow-hidden
                        ">
        
                                                        <a class="hidden-nested-link outline-offset-[-1px]"
                                                            href="https://www.linkedin.com/company/silicon-valley-bank?trk=public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-client-ingraph
                                                            data-tracking-control-name="public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-will-navigate>
                                                            Silicon Valley Bank
                                                        </a>
        
                                                    </h4>
        
                                                    <!---->
                                                    <div
                                                        class="body-text text-color-text-low-emphasis base-main-card__metadata">
        
                                                        <span class="main-job-card__location block mb-0.5 text-md leading-open font-normal text-color-text-low-emphasis">
                    Phoenix, AZ
                  </span>
        
                                                        <!---->
                                                        <time class="main-job-card__listdate text-color-text-low-emphasis font-normal
                      text-sm leading-open" datetime="2025-11-27">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                            4 days ago
        
                                                        </time>
        
                                                        <!---->
                                                    </div>
                                                    <!---->
                                                </div>
        
                                                <!---->
        
                                            </div>
        
        
        
        
                                        </li>
                                        <li>
        
        
        
        
        
        
        
                                            <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-main-card flex flex-wrap py-1.5 pr-2 babybear:pr-0
                
                base-main-card--link
                 main-job-card" data-entity-urn="urn:li:jobPosting:4331127946" data-impression-id="similar-jobs-19"
                                                data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                                data-tracking-id="FcYm5tplkNT1HQ/SFt8IJg==">
        
        
                                                <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                                    href="https://www.linkedin.com/jobs/view/lead-full-stack-software-engineer-%E2%80%93-api-lead-for-web-team-at-sayva-solutions-4331127946?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=FcYm5tplkNT1HQ%2FSFt8IJg%3D%3D"
                                                    data-tracking-control-name="public_jobs_similar-jobs"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
        
                                                    <span class="sr-only">
        
        
                Lead Full Stack Software Engineer – API Lead for Web Team
              
              
                  </span>
                                                </a>
        
        
        
                                                <img class="inline-block relative
                  
                  w-6 h-6
                  " data-delayed-url="https://media.licdn.com/dms/image/v2/C4D0BAQEzz3XvK065lQ/company-logo_100_100/company-logo_100_100/0/1645819146192/sayva_solutions_logo?e=2147483647&amp;v=beta&amp;t=XDKLN-Y84UJgD7noym1drmJYO8BRN0_NF7QlfWNY-TE" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/eojn00s72k70vnw5r0xj92t9e" alt>
        
        
                                                <div class="base-main-card__info self-center ml-1 flex-1 relative break-words papabear:min-w-0 mamabear:min-w-0 babybear:w-full
                    ">
                                                    <!---->
                                                    <h3 class="base-main-card__title line-clamp-1 font-sans text-md font-bold text-color-text overflow-hidden
                      
                      
                      base-main-card__title--link">
        
                                                        Lead Full Stack Software Engineer – API Lead for Web Team
        
                                                    </h3>
        
        
                                                    <h4 class="base-main-card__subtitle body-text text-color-text overflow-hidden
                        ">
        
                                                        <a class="hidden-nested-link outline-offset-[-1px]"
                                                            href="https://www.linkedin.com/company/sayva-solutions?trk=public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-client-ingraph
                                                            data-tracking-control-name="public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-will-navigate>
                                                            Sayva Solutions
                                                        </a>
        
                                                    </h4>
        
                                                    <!---->
                                                    <div
                                                        class="body-text text-color-text-low-emphasis base-main-card__metadata">
        
                                                        <span class="main-job-card__location block mb-0.5 text-md leading-open font-normal text-color-text-low-emphasis">
                    United States
                  </span>
        
                                                        <span class="main-job-card__salary-info block my-0.5 mx-0">
                    $150,000.00
                    -
                    $175,000.00
                  </span>
        
                                                        <time class="main-job-card__listdate text-color-text-low-emphasis font-normal
                      text-sm leading-open" datetime="2025-11-14">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                            2 weeks ago
        
                                                        </time>
        
                                                        <!---->
                                                    </div>
                                                    <!---->
                                                </div>
        
                                                <!---->
        
                                            </div>
        
        
        
        
                                        </li>
                                        <li>
        
        
        
        
        
        
        
                                            <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-main-card flex flex-wrap py-1.5 pr-2 babybear:pr-0
                
                base-main-card--link
                 main-job-card" data-entity-urn="urn:li:jobPosting:4334750065" data-impression-id="similar-jobs-20"
                                                data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                                data-tracking-id="12ZoTNsetkZO3xd3AbDxvQ==">
        
        
                                                <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                                    href="https://www.linkedin.com/jobs/view/full-stack-developer-kotlin-or-java-at-dataannotation-4334750065?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=12ZoTNsetkZO3xd3AbDxvQ%3D%3D"
                                                    data-tracking-control-name="public_jobs_similar-jobs"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
        
                                                    <span class="sr-only">
        
        
                Full Stack Developer (Kotlin or Java)
              
              
                  </span>
                                                </a>
        
        
        
                                                <img class="inline-block relative
                  
                  w-6 h-6
                  " data-delayed-url="https://media.licdn.com/dms/image/v2/D560BAQGKqLvQGwC3zg/company-logo_100_100/B56ZfRMtH6HUAU-/0/1751561458436/dataannotationtech_logo?e=2147483647&amp;v=beta&amp;t=tW1D6LXbvVVnNgn7S9LDHUSmbWTU7JaGEjyBOihkbSg" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/eojn00s72k70vnw5r0xj92t9e" alt>
        
        
                                                <div class="base-main-card__info self-center ml-1 flex-1 relative break-words papabear:min-w-0 mamabear:min-w-0 babybear:w-full
                    ">
                                                    <!---->
                                                    <h3 class="base-main-card__title line-clamp-1 font-sans text-md font-bold text-color-text overflow-hidden
                      
                      
                      base-main-card__title--link">
        
                                                        Full Stack Developer (Kotlin or Java)
        
                                                    </h3>
        
        
                                                    <h4 class="base-main-card__subtitle body-text text-color-text overflow-hidden
                        ">
        
                                                        <a class="hidden-nested-link outline-offset-[-1px]"
                                                            href="https://www.linkedin.com/company/dataannotationtech?trk=public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-client-ingraph
                                                            data-tracking-control-name="public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-will-navigate>
                                                            DataAnnotation
                                                        </a>
        
                                                    </h4>
        
                                                    <!---->
                                                    <div
                                                        class="body-text text-color-text-low-emphasis base-main-card__metadata">
        
                                                        <span class="main-job-card__location block mb-0.5 text-md leading-open font-normal text-color-text-low-emphasis">
                    Arizona, United States
                  </span>
        
                                                        <!---->
                                                        <time class="main-job-card__listdate text-color-text-low-emphasis font-normal
                      text-sm leading-open" datetime="2025-11-28">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                            3 days ago
        
                                                        </time>
        
                                                        <!---->
                                                    </div>
                                                    <!---->
                                                </div>
        
                                                <!---->
        
                                            </div>
        
        
        
        
                                        </li>
                                        <li>
        
        
        
        
        
        
        
                                            <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-main-card flex flex-wrap py-1.5 pr-2 babybear:pr-0
                
                base-main-card--link
                 main-job-card" data-entity-urn="urn:li:jobPosting:4300398057" data-impression-id="similar-jobs-21"
                                                data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                                data-tracking-id="CS4OjGwpe8qUrEZL4+YMuw==">
        
        
                                                <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                                    href="https://www.linkedin.com/jobs/view/sr-software-engineer-full-stack-net-at-openforce-4300398057?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=CS4OjGwpe8qUrEZL4%2BYMuw%3D%3D"
                                                    data-tracking-control-name="public_jobs_similar-jobs"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
        
                                                    <span class="sr-only">
        
        
                Sr. Software Engineer - Full Stack .NET
              
              
                  </span>
                                                </a>
        
        
        
                                                <img class="inline-block relative
                  
                  w-6 h-6
                  " data-delayed-url="https://media.licdn.com/dms/image/v2/D560BAQFxK_9Kiztekg/company-logo_100_100/company-logo_100_100/0/1708208558653/openforce_logo?e=2147483647&amp;v=beta&amp;t=TKKxRtw687c-ob0THKVXtfXhlc-L5ZeaqDKo9ZBrzj4" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/eojn00s72k70vnw5r0xj92t9e" alt>
        
        
                                                <div class="base-main-card__info self-center ml-1 flex-1 relative break-words papabear:min-w-0 mamabear:min-w-0 babybear:w-full
                    ">
                                                    <!---->
                                                    <h3 class="base-main-card__title line-clamp-1 font-sans text-md font-bold text-color-text overflow-hidden
                      
                      
                      base-main-card__title--link">
        
                                                        Sr. Software Engineer - Full Stack .NET
        
                                                    </h3>
        
        
                                                    <h4 class="base-main-card__subtitle body-text text-color-text overflow-hidden
                        ">
        
                                                        <a class="hidden-nested-link outline-offset-[-1px]"
                                                            href="https://www.linkedin.com/company/openforce?trk=public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-client-ingraph
                                                            data-tracking-control-name="public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-will-navigate>
                                                            Openforce
                                                        </a>
        
                                                    </h4>
        
                                                    <!---->
                                                    <div
                                                        class="body-text text-color-text-low-emphasis base-main-card__metadata">
        
                                                        <span class="main-job-card__location block mb-0.5 text-md leading-open font-normal text-color-text-low-emphasis">
                    Scottsdale, AZ
                  </span>
        
                                                        <!---->
                                                        <time class="main-job-card__listdate text-color-text-low-emphasis font-normal
                      text-sm leading-open" datetime="2025-11-21">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                            1 week ago
        
                                                        </time>
        
                                                        <!---->
                                                    </div>
                                                    <!---->
                                                </div>
        
                                                <!---->
        
                                            </div>
        
        
        
        
                                        </li>
                                        <li>
        
        
        
        
        
        
        
                                            <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-main-card flex flex-wrap py-1.5 pr-2 babybear:pr-0
                
                base-main-card--link
                 main-job-card" data-entity-urn="urn:li:jobPosting:4275810108" data-impression-id="similar-jobs-22"
                                                data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                                data-tracking-id="FWXM0wH9DXez9cevO9tOog==">
        
        
                                                <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                                    href="https://www.linkedin.com/jobs/view/fasi-senior-full-stack-software-developer-at-rise-services-inc-4275810108?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=FWXM0wH9DXez9cevO9tOog%3D%3D"
                                                    data-tracking-control-name="public_jobs_similar-jobs"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
        
                                                    <span class="sr-only">
        
        
                FASI Senior Full Stack Software Developer
              
              
                  </span>
                                                </a>
        
        
        
                                                <img class="inline-block relative
                  
                  w-6 h-6
                  " data-delayed-url="https://media.licdn.com/dms/image/v2/C510BAQG1EY3WvIOinA/company-logo_100_100/company-logo_100_100/0/1631390608018?e=2147483647&amp;v=beta&amp;t=e_tgnXzYYdW6C2xK4J6Nv13HZeMfGyx6CxbBppvS2oo" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/eojn00s72k70vnw5r0xj92t9e" alt>
        
        
                                                <div class="base-main-card__info self-center ml-1 flex-1 relative break-words papabear:min-w-0 mamabear:min-w-0 babybear:w-full
                    ">
                                                    <!---->
                                                    <h3 class="base-main-card__title line-clamp-1 font-sans text-md font-bold text-color-text overflow-hidden
                      
                      
                      base-main-card__title--link">
        
                                                        FASI Senior Full Stack Software Developer
        
                                                    </h3>
        
        
                                                    <h4 class="base-main-card__subtitle body-text text-color-text overflow-hidden
                        ">
        
                                                        <a class="hidden-nested-link outline-offset-[-1px]"
                                                            href="https://www.linkedin.com/company/rise-services-inc?trk=public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-client-ingraph
                                                            data-tracking-control-name="public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-will-navigate>
                                                            Rise Services, Inc.
                                                        </a>
        
                                                    </h4>
        
                                                    <!---->
                                                    <div
                                                        class="body-text text-color-text-low-emphasis base-main-card__metadata">
        
                                                        <span class="main-job-card__location block mb-0.5 text-md leading-open font-normal text-color-text-low-emphasis">
                    Mesa, AZ
                  </span>
        
                                                        <!---->
                                                        <time class="main-job-card__listdate text-color-text-low-emphasis font-normal
                      text-sm leading-open" datetime="2025-07-26">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                            4 months ago
        
                                                        </time>
        
                                                        <!---->
                                                    </div>
                                                    <!---->
                                                </div>
        
                                                <!---->
        
                                            </div>
        
        
        
        
                                        </li>
                                        <li>
        
        
        
        
        
        
        
                                            <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-main-card flex flex-wrap py-1.5 pr-2 babybear:pr-0
                
                base-main-card--link
                 main-job-card" data-entity-urn="urn:li:jobPosting:4304995973" data-impression-id="similar-jobs-23"
                                                data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                                data-tracking-id="qBHUXew/Di6HUaaHHfL7qw==">
        
        
                                                <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                                    href="https://www.linkedin.com/jobs/view/senior-fullstack-engineer-java-remote-at-first-citizens-bank-4304995973?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=qBHUXew%2FDi6HUaaHHfL7qw%3D%3D"
                                                    data-tracking-control-name="public_jobs_similar-jobs"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
        
                                                    <span class="sr-only">
        
        
                Senior Fullstack Engineer - Java (Remote)
              
              
                  </span>
                                                </a>
        
        
        
                                                <img class="inline-block relative
                  
                  w-6 h-6
                  " data-delayed-url="https://media.licdn.com/dms/image/v2/D4D0BAQHgxkVf6vMdyQ/company-logo_100_100/company-logo_100_100/0/1704223381092/first_citizens_bank_logo?e=2147483647&amp;v=beta&amp;t=EZSmofmrSj5BN2tEWfDj8Q4No-TE1yM0EzCU1BYFtSE" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/eojn00s72k70vnw5r0xj92t9e" alt>
        
        
                                                <div class="base-main-card__info self-center ml-1 flex-1 relative break-words papabear:min-w-0 mamabear:min-w-0 babybear:w-full
                    ">
                                                    <!---->
                                                    <h3 class="base-main-card__title line-clamp-1 font-sans text-md font-bold text-color-text overflow-hidden
                      
                      
                      base-main-card__title--link">
        
                                                        Senior Fullstack Engineer - Java (Remote)
        
                                                    </h3>
        
        
                                                    <h4 class="base-main-card__subtitle body-text text-color-text overflow-hidden
                        ">
        
                                                        <a class="hidden-nested-link outline-offset-[-1px]"
                                                            href="https://www.linkedin.com/company/first-citizens-bank?trk=public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-client-ingraph
                                                            data-tracking-control-name="public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-will-navigate>
                                                            First Citizens Bank
                                                        </a>
        
                                                    </h4>
        
                                                    <!---->
                                                    <div
                                                        class="body-text text-color-text-low-emphasis base-main-card__metadata">
        
                                                        <span class="main-job-card__location block mb-0.5 text-md leading-open font-normal text-color-text-low-emphasis">
                    Arizona, United States
                  </span>
        
                                                        <!---->
                                                        <time class="main-job-card__listdate text-color-text-low-emphasis font-normal
                      text-sm leading-open" datetime="2025-11-26">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                            5 days ago
        
                                                        </time>
        
                                                        <!---->
                                                    </div>
                                                    <!---->
                                                </div>
        
                                                <!---->
        
                                            </div>
        
        
        
        
                                        </li>
                                        <li>
        
        
        
        
        
        
        
                                            <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-main-card flex flex-wrap py-1.5 pr-2 babybear:pr-0
                
                base-main-card--link
                 main-job-card" data-entity-urn="urn:li:jobPosting:4324361864" data-impression-id="similar-jobs-24"
                                                data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                                data-tracking-id="aSk5iszICkrmRvWCBuH51g==">
        
        
                                                <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                                    href="https://www.linkedin.com/jobs/view/senior-full-stack-engineer-at-autodesk-4324361864?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=aSk5iszICkrmRvWCBuH51g%3D%3D"
                                                    data-tracking-control-name="public_jobs_similar-jobs"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
        
                                                    <span class="sr-only">
        
        
                Senior Full Stack Engineer
              
              
                  </span>
                                                </a>
        
        
        
                                                <img class="inline-block relative
                  
                  w-6 h-6
                  " data-delayed-url="https://media.licdn.com/dms/image/v2/D560BAQGrSi2UOCdL5g/company-logo_100_100/company-logo_100_100/0/1719952472030/autodesk_logo?e=2147483647&amp;v=beta&amp;t=ejv20VZdhB7hf_u0Lk3oSEZZ9gfuIp9MWUH0ilyn5zs" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/eojn00s72k70vnw5r0xj92t9e" alt>
        
        
                                                <div class="base-main-card__info self-center ml-1 flex-1 relative break-words papabear:min-w-0 mamabear:min-w-0 babybear:w-full
                    ">
                                                    <!---->
                                                    <h3 class="base-main-card__title line-clamp-1 font-sans text-md font-bold text-color-text overflow-hidden
                      
                      
                      base-main-card__title--link">
        
                                                        Senior Full Stack Engineer
        
                                                    </h3>
        
        
                                                    <h4 class="base-main-card__subtitle body-text text-color-text overflow-hidden
                        ">
        
                                                        <a class="hidden-nested-link outline-offset-[-1px]"
                                                            href="https://www.linkedin.com/company/autodesk?trk=public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-client-ingraph
                                                            data-tracking-control-name="public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-will-navigate>
                                                            Autodesk
                                                        </a>
        
                                                    </h4>
        
                                                    <!---->
                                                    <div
                                                        class="body-text text-color-text-low-emphasis base-main-card__metadata">
        
                                                        <span class="main-job-card__location block mb-0.5 text-md leading-open font-normal text-color-text-low-emphasis">
                    Arizona, United States
                  </span>
        
                                                        <span class="main-job-card__salary-info block my-0.5 mx-0">
                    $110,300.00
                    -
                    $190,300.00
                  </span>
        
                                                        <time class="main-job-card__listdate text-color-text-low-emphasis font-normal
                      text-sm leading-open" datetime="2025-11-24">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                            1 week ago
        
                                                        </time>
        
                                                        <!---->
                                                    </div>
                                                    <!---->
                                                </div>
        
                                                <!---->
        
                                            </div>
        
        
        
        
                                        </li>
                                        <li>
        
        
        
        
        
        
        
                                            <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-main-card flex flex-wrap py-1.5 pr-2 babybear:pr-0
                
                base-main-card--link
                 main-job-card" data-entity-urn="urn:li:jobPosting:4324541675" data-impression-id="similar-jobs-25"
                                                data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                                data-tracking-id="KWXreeguoYS8E9h7EzpLOQ==">
        
        
                                                <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                                    href="https://www.linkedin.com/jobs/view/front-end-design-engineer-at-jobs-via-dice-4324541675?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=KWXreeguoYS8E9h7EzpLOQ%3D%3D"
                                                    data-tracking-control-name="public_jobs_similar-jobs"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
        
                                                    <span class="sr-only">
        
        
                Front-End Design Engineer
              
              
                  </span>
                                                </a>
        
        
        
                                                <img class="inline-block relative
                  
                  w-6 h-6
                  " data-delayed-url="https://media.licdn.com/dms/image/v2/D560BAQFwOT1y-MRTFQ/company-logo_100_100/B56ZVEKZkcHsAQ-/0/1740605332130/jobs_via_dice_logo?e=2147483647&amp;v=beta&amp;t=EZY1uMT7XQYYUs4UMQmbM_7Zi-p9IWZqJHT9xbNktRY" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/eojn00s72k70vnw5r0xj92t9e" alt>
        
        
                                                <div class="base-main-card__info self-center ml-1 flex-1 relative break-words papabear:min-w-0 mamabear:min-w-0 babybear:w-full
                    ">
                                                    <!---->
                                                    <h3 class="base-main-card__title line-clamp-1 font-sans text-md font-bold text-color-text overflow-hidden
                      
                      
                      base-main-card__title--link">
        
                                                        Front-End Design Engineer
        
                                                    </h3>
        
        
                                                    <h4 class="base-main-card__subtitle body-text text-color-text overflow-hidden
                        ">
        
                                                        <a class="hidden-nested-link outline-offset-[-1px]"
                                                            href="https://www.linkedin.com/company/jobs-via-dice?trk=public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-client-ingraph
                                                            data-tracking-control-name="public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-will-navigate>
                                                            Jobs via Dice
                                                        </a>
        
                                                    </h4>
        
                                                    <!---->
                                                    <div
                                                        class="body-text text-color-text-low-emphasis base-main-card__metadata">
        
                                                        <span class="main-job-card__location block mb-0.5 text-md leading-open font-normal text-color-text-low-emphasis">
                    Mesa, AZ
                  </span>
        
                                                        <!---->
                                                        <time class="main-job-card__listdate text-color-text-low-emphasis font-normal
                      text-sm leading-open" datetime="2025-11-26">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                            5 days ago
        
                                                        </time>
        
                                                        <!---->
                                                    </div>
                                                    <!---->
                                                </div>
        
                                                <!---->
        
                                            </div>
        
        
        
        
                                        </li>
                                        <li>
        
        
        
        
        
        
        
                                            <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-main-card flex flex-wrap py-1.5 pr-2 babybear:pr-0
                
                base-main-card--link
                 main-job-card" data-entity-urn="urn:li:jobPosting:4334650810" data-impression-id="similar-jobs-26"
                                                data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                                data-tracking-id="o2Y7/lhqiXV2vkOB1OLYYQ==">
        
        
                                                <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                                    href="https://www.linkedin.com/jobs/view/senior-web-developer-barracuda-com-at-barracuda-4334650810?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=o2Y7%2FlhqiXV2vkOB1OLYYQ%3D%3D"
                                                    data-tracking-control-name="public_jobs_similar-jobs"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
        
                                                    <span class="sr-only">
        
        
                Senior Web Developer, Barracuda.com
              
              
                  </span>
                                                </a>
        
        
        
                                                <img class="inline-block relative
                  
                  w-6 h-6
                  " data-delayed-url="https://media.licdn.com/dms/image/v2/C560BAQEUa2aE1sjj7w/company-logo_100_100/company-logo_100_100/0/1630608025093/barracuda_networks_logo?e=2147483647&amp;v=beta&amp;t=lB_OKttgTXcN5dVd-nfMkFaANxzLz7_SPn1VKC26KGM" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/eojn00s72k70vnw5r0xj92t9e" alt>
        
        
                                                <div class="base-main-card__info self-center ml-1 flex-1 relative break-words papabear:min-w-0 mamabear:min-w-0 babybear:w-full
                    ">
                                                    <!---->
                                                    <h3 class="base-main-card__title line-clamp-1 font-sans text-md font-bold text-color-text overflow-hidden
                      
                      
                      base-main-card__title--link">
        
                                                        Senior Web Developer, Barracuda.com
        
                                                    </h3>
        
        
                                                    <h4 class="base-main-card__subtitle body-text text-color-text overflow-hidden
                        ">
        
                                                        <a class="hidden-nested-link outline-offset-[-1px]"
                                                            href="https://www.linkedin.com/company/barracuda-networks?trk=public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-client-ingraph
                                                            data-tracking-control-name="public_jobs_similar-jobs_main-jobs-card-subtitle"
                                                            data-tracking-will-navigate>
                                                            Barracuda
                                                        </a>
        
                                                    </h4>
        
                                                    <!---->
                                                    <div
                                                        class="body-text text-color-text-low-emphasis base-main-card__metadata">
        
                                                        <span class="main-job-card__location block mb-0.5 text-md leading-open font-normal text-color-text-low-emphasis">
                    Arizona, United States
                  </span>
        
                                                        <!---->
                                                        <time class="main-job-card__listdate text-color-text-low-emphasis font-normal
                      text-sm leading-open" datetime="2025-11-06">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                            3 weeks ago
        
                                                        </time>
        
                                                        <!---->
                                                    </div>
                                                    <!---->
                                                </div>
        
                                                <!---->
        
                                            </div>
        
        
        
        
                                        </li>
        
                                    </ul>
        
                                    <button class="show-more-less__button show-more-less__more-button show-more-less-button
                        " aria-expanded="false" data-tracking-control-name="public_jobs_similar-jobs_show_more">
        
                      Show more jobs like this
                    
                      <icon class="show-more-less__button--chevron show-more-less-button-icon" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/cyolgscd0imw2ldqppkrb84vo"></icon>
                    </button>
        
                                    <button class="show-more-less__button show-more-less__less-button show-more-less-button
                        show-more-less__button--hide" aria-expanded="false" data-tracking-control-name="public_jobs_similar-jobs_show_more">
        
                      Show fewer jobs like this
                    
                      <icon class="show-more-less__button--chevron show-more-less-button-icon" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/4chtt12k98xwnba1nimld2oyg"></icon>
                    </button>
                                </div>
        
        
                            </div>
                        </section>
        
        
        
        
                    </div>
                </section>
                <section
                    class="right-rail papabear:w-right-rail-width papabear:ml-column-gutter mamabear:max-w-[790px] mamabear:px-mobile-container-padding babybear:max-w-[790px] babybear:px-mobile-container-padding">
        
        
        
        
        
        
                    <section class="aside-section-container mb-4 people-also-viewed">
        
                        <h2 class="aside-section-container__title section-title">
                            People also viewed
                        </h2>
        
                        <!---->
                        <div class="aside-section-container__content break-words">
        
                            <ul class="people-also-viewed__list">
                                <li>
        
        
        
        
                                    <!---->
        
                                    <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-card" data-entity-urn="urn:li:jobPosting:4324031457" data-impression-id="people-also-viewed-0"
                                        data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                        data-tracking-id="87hJ7jWNfaI4S/yqOkexWw==">
        
        
                                        <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                            href="https://www.linkedin.com/jobs/view/senior-software-engineer-full-stack-robot-fleet-tools-at-erthos-4324031457?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=87hJ7jWNfaI4S%2FyqOkexWw%3D%3D"
                                            data-tracking-control-name="public_jobs_people-also-viewed"
                                            data-tracking-client-ingraph data-tracking-will-navigate>
        
                                            <span class="sr-only">
        
        
                Senior Software Engineer - Full Stack - Robot Fleet Tools
              
              
                  </span>
                                        </a>
        
        
                                        <!---->
                                        <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                            <h3
                                                class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                Senior Software Engineer - Full Stack - Robot Fleet Tools
        
                                                <!---->
                                            </h3>
        
                                            <p class="base-aside-card__subtitle font-sans text-sm text-color-text leading-regular break-words
                        ">
        
                                                <a class="hidden-nested-link"
                                                    href="https://www.linkedin.com/company/erthos?trk=public_jobs_people-also-viewed_aside-job-card-subtitle"
                                                    data-tracking-control-name="public_jobs_people-also-viewed_aside-job-card-subtitle"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
                                                    Erthos
                                                </a>
        
                                            </p>
        
                                            <!---->
                                            <!---->
                                            <div
                                                class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                <span class="aside-job-card__location">
                    Chandler, AZ
                  </span>
        
                                                <!---->
                                                <time class="aside-job-card__listdate" datetime="2025-11-22">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                    1 week ago
        
                                                </time>
        
                                                <!---->
                                            </div>
        
                                            <!---->
                                        </div>
                                        <!---->
                                        <!---->
        
                                    </div>
        
        
        
        
                                </li>
                                <li>
        
        
        
        
                                    <!---->
        
                                    <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-card" data-entity-urn="urn:li:jobPosting:4316204780" data-impression-id="people-also-viewed-1"
                                        data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                        data-tracking-id="IaQjyfFmTu/am3+nzVBPrA==">
        
        
                                        <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                            href="https://www.linkedin.com/jobs/view/staff-software-engineer-at-thermo-fisher-scientific-4316204780?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=IaQjyfFmTu%2Fam3%2BnzVBPrA%3D%3D"
                                            data-tracking-control-name="public_jobs_people-also-viewed"
                                            data-tracking-client-ingraph data-tracking-will-navigate>
        
                                            <span class="sr-only">
        
        
                Staff Software Engineer
              
              
                  </span>
                                        </a>
        
        
                                        <!---->
                                        <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                            <h3
                                                class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                Staff Software Engineer
        
                                                <!---->
                                            </h3>
        
                                            <p class="base-aside-card__subtitle font-sans text-sm text-color-text leading-regular break-words
                        ">
        
                                                <a class="hidden-nested-link"
                                                    href="https://www.linkedin.com/company/thermo-fisher-scientific?trk=public_jobs_people-also-viewed_aside-job-card-subtitle"
                                                    data-tracking-control-name="public_jobs_people-also-viewed_aside-job-card-subtitle"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
                                                    Thermo Fisher Scientific
                                                </a>
        
                                            </p>
        
                                            <!---->
                                            <!---->
                                            <div
                                                class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                <span class="aside-job-card__location">
                    Arizona, United States
                  </span>
        
                                                <span class="aside-job-card__salary-info">
                    $93,800.00
                    -
                    $140,675.00
                  </span>
        
                                                <time class="aside-job-card__listdate" datetime="2025-11-16">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                    2 weeks ago
        
                                                </time>
        
                                                <!---->
                                            </div>
        
                                            <!---->
                                        </div>
                                        <!---->
                                        <!---->
        
                                    </div>
        
        
        
        
                                </li>
                                <li>
        
        
        
        
                                    <!---->
        
                                    <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-card" data-entity-urn="urn:li:jobPosting:4338367638" data-impression-id="people-also-viewed-2"
                                        data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                        data-tracking-id="B81xAQ+XnlzAjQ92wWqB8w==">
        
        
                                        <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                            href="https://www.linkedin.com/jobs/view/web-designer-at-dataannotation-4338367638?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=B81xAQ%2BXnlzAjQ92wWqB8w%3D%3D"
                                            data-tracking-control-name="public_jobs_people-also-viewed"
                                            data-tracking-client-ingraph data-tracking-will-navigate>
        
                                            <span class="sr-only">
        
        
                Web Designer
              
              
                  </span>
                                        </a>
        
        
                                        <!---->
                                        <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                            <h3
                                                class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                Web Designer
        
                                                <!---->
                                            </h3>
        
                                            <p class="base-aside-card__subtitle font-sans text-sm text-color-text leading-regular break-words
                        ">
        
                                                <a class="hidden-nested-link"
                                                    href="https://www.linkedin.com/company/dataannotationtech?trk=public_jobs_people-also-viewed_aside-job-card-subtitle"
                                                    data-tracking-control-name="public_jobs_people-also-viewed_aside-job-card-subtitle"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
                                                    DataAnnotation
                                                </a>
        
                                            </p>
        
                                            <!---->
                                            <!---->
                                            <div
                                                class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                <span class="aside-job-card__location">
                    Arizona, United States
                  </span>
        
                                                <span class="aside-job-card__salary-info">
                    $20.00
                    -
                    $40.00
                  </span>
        
                                                <time class="aside-job-card__listdate" datetime="2025-11-21">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                    1 week ago
        
                                                </time>
        
                                                <!---->
                                            </div>
        
                                            <!---->
                                        </div>
                                        <!---->
                                        <!---->
        
                                    </div>
        
        
        
        
                                </li>
                                <li>
        
        
        
        
                                    <!---->
        
                                    <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-card" data-entity-urn="urn:li:jobPosting:4338377761" data-impression-id="people-also-viewed-3"
                                        data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                        data-tracking-id="Qx1kwr5nt68jNY5bn0larQ==">
        
        
                                        <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                            href="https://www.linkedin.com/jobs/view/e-commerce-web-designer-at-dataannotation-4338377761?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=Qx1kwr5nt68jNY5bn0larQ%3D%3D"
                                            data-tracking-control-name="public_jobs_people-also-viewed"
                                            data-tracking-client-ingraph data-tracking-will-navigate>
        
                                            <span class="sr-only">
        
        
                E-Commerce Web Designer
              
              
                  </span>
                                        </a>
        
        
                                        <!---->
                                        <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                            <h3
                                                class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                E-Commerce Web Designer
        
                                                <!---->
                                            </h3>
        
                                            <p class="base-aside-card__subtitle font-sans text-sm text-color-text leading-regular break-words
                        ">
        
                                                <a class="hidden-nested-link"
                                                    href="https://www.linkedin.com/company/dataannotationtech?trk=public_jobs_people-also-viewed_aside-job-card-subtitle"
                                                    data-tracking-control-name="public_jobs_people-also-viewed_aside-job-card-subtitle"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
                                                    DataAnnotation
                                                </a>
        
                                            </p>
        
                                            <!---->
                                            <!---->
                                            <div
                                                class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                <span class="aside-job-card__location">
                    Arizona, United States
                  </span>
        
                                                <span class="aside-job-card__salary-info">
                    $20.00
                    -
                    $40.00
                  </span>
        
                                                <time class="aside-job-card__listdate" datetime="2025-11-21">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                    1 week ago
        
                                                </time>
        
                                                <!---->
                                            </div>
        
                                            <!---->
                                        </div>
                                        <!---->
                                        <!---->
        
                                    </div>
        
        
        
        
                                </li>
                                <li>
        
        
        
        
                                    <!---->
        
                                    <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-card" data-entity-urn="urn:li:jobPosting:4338268151" data-impression-id="people-also-viewed-4"
                                        data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                        data-tracking-id="aP4kHGyO4ZuHzIho8kHosQ==">
        
        
                                        <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                            href="https://www.linkedin.com/jobs/view/web-ui-designer-at-dataannotation-4338268151?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=aP4kHGyO4ZuHzIho8kHosQ%3D%3D"
                                            data-tracking-control-name="public_jobs_people-also-viewed"
                                            data-tracking-client-ingraph data-tracking-will-navigate>
        
                                            <span class="sr-only">
        
        
                Web UI Designer
              
              
                  </span>
                                        </a>
        
        
                                        <!---->
                                        <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                            <h3
                                                class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                Web UI Designer
        
                                                <!---->
                                            </h3>
        
                                            <p class="base-aside-card__subtitle font-sans text-sm text-color-text leading-regular break-words
                        ">
        
                                                <a class="hidden-nested-link"
                                                    href="https://www.linkedin.com/company/dataannotationtech?trk=public_jobs_people-also-viewed_aside-job-card-subtitle"
                                                    data-tracking-control-name="public_jobs_people-also-viewed_aside-job-card-subtitle"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
                                                    DataAnnotation
                                                </a>
        
                                            </p>
        
                                            <!---->
                                            <!---->
                                            <div
                                                class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                <span class="aside-job-card__location">
                    Arizona, United States
                  </span>
        
                                                <span class="aside-job-card__salary-info">
                    $20.00
                    -
                    $40.00
                  </span>
        
                                                <time class="aside-job-card__listdate" datetime="2025-11-21">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                    1 week ago
        
                                                </time>
        
                                                <!---->
                                            </div>
        
                                            <!---->
                                        </div>
                                        <!---->
                                        <!---->
        
                                    </div>
        
        
        
        
                                </li>
                                <li>
        
        
        
        
                                    <!---->
        
                                    <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-card" data-entity-urn="urn:li:jobPosting:4337628240" data-impression-id="people-also-viewed-5"
                                        data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                        data-tracking-id="G/IDprYZeY9PTYJQ4Bm3Qw==">
        
        
                                        <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                            href="https://www.linkedin.com/jobs/view/visual-web-designer-at-dataannotation-4337628240?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=G%2FIDprYZeY9PTYJQ4Bm3Qw%3D%3D"
                                            data-tracking-control-name="public_jobs_people-also-viewed"
                                            data-tracking-client-ingraph data-tracking-will-navigate>
        
                                            <span class="sr-only">
        
        
                Visual Web Designer
              
              
                  </span>
                                        </a>
        
        
                                        <!---->
                                        <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                            <h3
                                                class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                Visual Web Designer
        
                                                <!---->
                                            </h3>
        
                                            <p class="base-aside-card__subtitle font-sans text-sm text-color-text leading-regular break-words
                        ">
        
                                                <a class="hidden-nested-link"
                                                    href="https://www.linkedin.com/company/dataannotationtech?trk=public_jobs_people-also-viewed_aside-job-card-subtitle"
                                                    data-tracking-control-name="public_jobs_people-also-viewed_aside-job-card-subtitle"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
                                                    DataAnnotation
                                                </a>
        
                                            </p>
        
                                            <!---->
                                            <!---->
                                            <div
                                                class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                <span class="aside-job-card__location">
                    Arizona, United States
                  </span>
        
                                                <span class="aside-job-card__salary-info">
                    $20.00
                    -
                    $40.00
                  </span>
        
                                                <time class="aside-job-card__listdate" datetime="2025-11-21">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                    1 week ago
        
                                                </time>
        
                                                <!---->
                                            </div>
        
                                            <!---->
                                        </div>
                                        <!---->
                                        <!---->
        
                                    </div>
        
        
        
        
                                </li>
                                <li>
        
        
        
        
                                    <!---->
        
                                    <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-card" data-entity-urn="urn:li:jobPosting:4337628184" data-impression-id="people-also-viewed-6"
                                        data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                        data-tracking-id="fBoqxK2d33az13p64Hmxfg==">
        
        
                                        <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                            href="https://www.linkedin.com/jobs/view/responsive-web-designer-at-dataannotation-4337628184?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=fBoqxK2d33az13p64Hmxfg%3D%3D"
                                            data-tracking-control-name="public_jobs_people-also-viewed"
                                            data-tracking-client-ingraph data-tracking-will-navigate>
        
                                            <span class="sr-only">
        
        
                Responsive Web Designer
              
              
                  </span>
                                        </a>
        
        
                                        <!---->
                                        <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                            <h3
                                                class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                Responsive Web Designer
        
                                                <!---->
                                            </h3>
        
                                            <p class="base-aside-card__subtitle font-sans text-sm text-color-text leading-regular break-words
                        ">
        
                                                <a class="hidden-nested-link"
                                                    href="https://www.linkedin.com/company/dataannotationtech?trk=public_jobs_people-also-viewed_aside-job-card-subtitle"
                                                    data-tracking-control-name="public_jobs_people-also-viewed_aside-job-card-subtitle"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
                                                    DataAnnotation
                                                </a>
        
                                            </p>
        
                                            <!---->
                                            <!---->
                                            <div
                                                class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                <span class="aside-job-card__location">
                    Arizona, United States
                  </span>
        
                                                <span class="aside-job-card__salary-info">
                    $20.00
                    -
                    $40.00
                  </span>
        
                                                <time class="aside-job-card__listdate" datetime="2025-11-21">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                    1 week ago
        
                                                </time>
        
                                                <!---->
                                            </div>
        
                                            <!---->
                                        </div>
                                        <!---->
                                        <!---->
        
                                    </div>
        
        
        
        
                                </li>
                                <li>
        
        
        
        
                                    <!---->
        
                                    <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-card" data-entity-urn="urn:li:jobPosting:4338268179" data-impression-id="people-also-viewed-7"
                                        data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                        data-tracking-id="nchbHFv5DRE+nfY20sJjUA==">
        
        
                                        <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                            href="https://www.linkedin.com/jobs/view/digital-web-designer-at-dataannotation-4338268179?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=nchbHFv5DRE%2BnfY20sJjUA%3D%3D"
                                            data-tracking-control-name="public_jobs_people-also-viewed"
                                            data-tracking-client-ingraph data-tracking-will-navigate>
        
                                            <span class="sr-only">
        
        
                Digital Web Designer
              
              
                  </span>
                                        </a>
        
        
                                        <!---->
                                        <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                            <h3
                                                class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                Digital Web Designer
        
                                                <!---->
                                            </h3>
        
                                            <p class="base-aside-card__subtitle font-sans text-sm text-color-text leading-regular break-words
                        ">
        
                                                <a class="hidden-nested-link"
                                                    href="https://www.linkedin.com/company/dataannotationtech?trk=public_jobs_people-also-viewed_aside-job-card-subtitle"
                                                    data-tracking-control-name="public_jobs_people-also-viewed_aside-job-card-subtitle"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
                                                    DataAnnotation
                                                </a>
        
                                            </p>
        
                                            <!---->
                                            <!---->
                                            <div
                                                class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                <span class="aside-job-card__location">
                    Arizona, United States
                  </span>
        
                                                <span class="aside-job-card__salary-info">
                    $20.00
                    -
                    $40.00
                  </span>
        
                                                <time class="aside-job-card__listdate" datetime="2025-11-21">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                    1 week ago
        
                                                </time>
        
                                                <!---->
                                            </div>
        
                                            <!---->
                                        </div>
                                        <!---->
                                        <!---->
        
                                    </div>
        
        
        
        
                                </li>
                                <li>
        
        
        
        
                                    <!---->
        
                                    <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-card" data-entity-urn="urn:li:jobPosting:4337638507" data-impression-id="people-also-viewed-8"
                                        data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                        data-tracking-id="kGk658cTjzSj0zoFFKqKsA==">
        
        
                                        <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                            href="https://www.linkedin.com/jobs/view/ux-web-designer-at-dataannotation-4337638507?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=kGk658cTjzSj0zoFFKqKsA%3D%3D"
                                            data-tracking-control-name="public_jobs_people-also-viewed"
                                            data-tracking-client-ingraph data-tracking-will-navigate>
        
                                            <span class="sr-only">
        
        
                UX Web Designer
              
              
                  </span>
                                        </a>
        
        
                                        <!---->
                                        <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                            <h3
                                                class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                UX Web Designer
        
                                                <!---->
                                            </h3>
        
                                            <p class="base-aside-card__subtitle font-sans text-sm text-color-text leading-regular break-words
                        ">
        
                                                <a class="hidden-nested-link"
                                                    href="https://www.linkedin.com/company/dataannotationtech?trk=public_jobs_people-also-viewed_aside-job-card-subtitle"
                                                    data-tracking-control-name="public_jobs_people-also-viewed_aside-job-card-subtitle"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
                                                    DataAnnotation
                                                </a>
        
                                            </p>
        
                                            <!---->
                                            <!---->
                                            <div
                                                class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                <span class="aside-job-card__location">
                    Arizona, United States
                  </span>
        
                                                <span class="aside-job-card__salary-info">
                    $20.00
                    -
                    $40.00
                  </span>
        
                                                <time class="aside-job-card__listdate" datetime="2025-11-21">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                    1 week ago
        
                                                </time>
        
                                                <!---->
                                            </div>
        
                                            <!---->
                                        </div>
                                        <!---->
                                        <!---->
        
                                    </div>
        
        
        
        
                                </li>
                                <li>
        
        
        
        
                                    <!---->
        
                                    <div class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                 base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-card" data-entity-urn="urn:li:jobPosting:4324040200" data-impression-id="people-also-viewed-9"
                                        data-reference-id="ZT2577V+dEBTBQRTuGiTvg=="
                                        data-tracking-id="JRPR5JItZsnq6m3gIpNZrQ==">
        
        
                                        <a class="base-card__full-link absolute top-0 right-0 bottom-0 left-0 p-0 z-[2] outline-offset-[4px]"
                                            href="https://www.linkedin.com/jobs/view/senior-systems-engineer-at-piper-companies-4324040200?refId=ZT2577V%2BdEBTBQRTuGiTvg%3D%3D&amp;trackingId=JRPR5JItZsnq6m3gIpNZrQ%3D%3D"
                                            data-tracking-control-name="public_jobs_people-also-viewed"
                                            data-tracking-client-ingraph data-tracking-will-navigate>
        
                                            <span class="sr-only">
        
        
                Senior Systems Engineer
              
              
                  </span>
                                        </a>
        
        
                                        <!---->
                                        <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                            <h3
                                                class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                Senior Systems Engineer
        
                                                <!---->
                                            </h3>
        
                                            <p class="base-aside-card__subtitle font-sans text-sm text-color-text leading-regular break-words
                        ">
        
                                                <a class="hidden-nested-link"
                                                    href="https://www.linkedin.com/company/pipercompanies?trk=public_jobs_people-also-viewed_aside-job-card-subtitle"
                                                    data-tracking-control-name="public_jobs_people-also-viewed_aside-job-card-subtitle"
                                                    data-tracking-client-ingraph data-tracking-will-navigate>
                                                    Piper Companies
                                                </a>
        
                                            </p>
        
                                            <!---->
                                            <!---->
                                            <div
                                                class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                <span class="aside-job-card__location">
                    Phoenix, AZ
                  </span>
        
                                                <!---->
                                                <time class="aside-job-card__listdate--new" datetime="2025-12-01">
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
                                                    11 hours ago
        
                                                </time>
        
                                                <!---->
                                            </div>
        
                                            <!---->
                                        </div>
                                        <!---->
                                        <!---->
        
                                    </div>
        
        
        
        
                                </li>
                            </ul>
        
                        </div>
                    </section>
        
        
        
        
        
        
        
        
                    <section class="aside-section-container mb-4 similar-searches">
        
                        <h2 class="aside-section-container__title section-title">
                            Similar Searches
                        </h2>
        
                        <!---->
                        <div class="aside-section-container__content break-words">
        
        
        
        
        
                            <div class="show-more-less">
                                <!---->
                                <ul data-max-num-to-show="12" class="show-more-less__list show-more-less__list--hide-after-12"
                                    data-impression-id="public_jobs_show-more-less">
        
                                    <li>
        
        
        
        
        
                                        <!---->
        
                                        <a href="https://www.linkedin.com/jobs/freelance-web-developer-jobs?trk=public_jobs_full-click"
                                            target="_self" data-tracking-control-name="public_jobs_full-click"
                                            data-tracking-will-navigate class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                outline-offset-[4px] base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-search-result-card">
        
        
                                            <!---->
        
                                            <!---->
                                            <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                                <h3
                                                    class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                    Freelance Web Developer jobs
        
                                                    <!---->
                                                </h3>
        
                                                <!---->
                                                <!---->
                                                <!---->
                                                <div
                                                    class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                    22 open jobs
        
                                                </div>
        
                                                <!---->
                                            </div>
                                            <!---->
                                            <!---->
        
                                        </a>
        
        
        
        
                                    </li>
                                    <li>
        
        
        
        
        
                                        <!---->
        
                                        <a href="https://www.linkedin.com/jobs/web-developer-jobs?trk=public_jobs_full-click"
                                            target="_self" data-tracking-control-name="public_jobs_full-click"
                                            data-tracking-will-navigate class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                outline-offset-[4px] base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-search-result-card">
        
        
                                            <!---->
        
                                            <!---->
                                            <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                                <h3
                                                    class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                    Web Developer jobs
        
                                                    <!---->
                                                </h3>
        
                                                <!---->
                                                <!---->
                                                <!---->
                                                <div
                                                    class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                    39,398 open jobs
        
                                                </div>
        
                                                <!---->
                                            </div>
                                            <!---->
                                            <!---->
        
                                        </a>
        
        
        
        
                                    </li>
                                    <li>
        
        
        
        
        
                                        <!---->
        
                                        <a href="https://www.linkedin.com/jobs/frontend-developer-jobs?trk=public_jobs_full-click"
                                            target="_self" data-tracking-control-name="public_jobs_full-click"
                                            data-tracking-will-navigate class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                outline-offset-[4px] base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-search-result-card">
        
        
                                            <!---->
        
                                            <!---->
                                            <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                                <h3
                                                    class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                    Frontend Developer jobs
        
                                                    <!---->
                                                </h3>
        
                                                <!---->
                                                <!---->
                                                <!---->
                                                <div
                                                    class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                    17,238 open jobs
        
                                                </div>
        
                                                <!---->
                                            </div>
                                            <!---->
                                            <!---->
        
                                        </a>
        
        
        
        
                                    </li>
                                    <li>
        
        
        
        
        
                                        <!---->
        
                                        <a href="https://www.linkedin.com/jobs/javascript-developer-jobs?trk=public_jobs_full-click"
                                            target="_self" data-tracking-control-name="public_jobs_full-click"
                                            data-tracking-will-navigate class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                outline-offset-[4px] base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-search-result-card">
        
        
                                            <!---->
        
                                            <!---->
                                            <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                                <h3
                                                    class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                    Javascript Developer jobs
        
                                                    <!---->
                                                </h3>
        
                                                <!---->
                                                <!---->
                                                <!---->
                                                <div
                                                    class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                    35,575 open jobs
        
                                                </div>
        
                                                <!---->
                                            </div>
                                            <!---->
                                            <!---->
        
                                        </a>
        
        
        
        
                                    </li>
                                    <li>
        
        
        
        
        
                                        <!---->
        
                                        <a href="https://www.linkedin.com/jobs/junior-software-engineer-jobs?trk=public_jobs_full-click"
                                            target="_self" data-tracking-control-name="public_jobs_full-click"
                                            data-tracking-will-navigate class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                outline-offset-[4px] base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-search-result-card">
        
        
                                            <!---->
        
                                            <!---->
                                            <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                                <h3
                                                    class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                    Junior Software Engineer jobs
        
                                                    <!---->
                                                </h3>
        
                                                <!---->
                                                <!---->
                                                <!---->
                                                <div
                                                    class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                    233,545 open jobs
        
                                                </div>
        
                                                <!---->
                                            </div>
                                            <!---->
                                            <!---->
        
                                        </a>
        
        
        
        
                                    </li>
                                    <li>
        
        
        
        
        
                                        <!---->
        
                                        <a href="https://www.linkedin.com/jobs/writer-jobs?trk=public_jobs_full-click"
                                            target="_self" data-tracking-control-name="public_jobs_full-click"
                                            data-tracking-will-navigate class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                outline-offset-[4px] base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-search-result-card">
        
        
                                            <!---->
        
                                            <!---->
                                            <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                                <h3
                                                    class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                    Writer jobs
        
                                                    <!---->
                                                </h3>
        
                                                <!---->
                                                <!---->
                                                <!---->
                                                <div
                                                    class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                    26,384 open jobs
        
                                                </div>
        
                                                <!---->
                                            </div>
                                            <!---->
                                            <!---->
        
                                        </a>
        
        
        
        
                                    </li>
                                    <li>
        
        
        
        
        
                                        <!---->
        
                                        <a href="https://www.linkedin.com/jobs/developer-jobs?trk=public_jobs_full-click"
                                            target="_self" data-tracking-control-name="public_jobs_full-click"
                                            data-tracking-will-navigate class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                outline-offset-[4px] base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-search-result-card">
        
        
                                            <!---->
        
                                            <!---->
                                            <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                                <h3
                                                    class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                    Developer jobs
        
                                                    <!---->
                                                </h3>
        
                                                <!---->
                                                <!---->
                                                <!---->
                                                <div
                                                    class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                    258,935 open jobs
        
                                                </div>
        
                                                <!---->
                                            </div>
                                            <!---->
                                            <!---->
        
                                        </a>
        
        
        
        
                                    </li>
                                    <li>
        
        
        
        
        
                                        <!---->
        
                                        <a href="https://www.linkedin.com/jobs/junior-developer-jobs?trk=public_jobs_full-click"
                                            target="_self" data-tracking-control-name="public_jobs_full-click"
                                            data-tracking-will-navigate class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                outline-offset-[4px] base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-search-result-card">
        
        
                                            <!---->
        
                                            <!---->
                                            <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                                <h3
                                                    class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                    Junior Developer jobs
        
                                                    <!---->
                                                </h3>
        
                                                <!---->
                                                <!---->
                                                <!---->
                                                <div
                                                    class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                    11,766 open jobs
        
                                                </div>
        
                                                <!---->
                                            </div>
                                            <!---->
                                            <!---->
        
                                        </a>
        
        
        
        
                                    </li>
                                    <li>
        
        
        
        
        
                                        <!---->
        
                                        <a href="https://www.linkedin.com/jobs/full-stack-engineer-jobs?trk=public_jobs_full-click"
                                            target="_self" data-tracking-control-name="public_jobs_full-click"
                                            data-tracking-will-navigate class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                outline-offset-[4px] base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-search-result-card">
        
        
                                            <!---->
        
                                            <!---->
                                            <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                                <h3
                                                    class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                    Full Stack Engineer jobs
        
                                                    <!---->
                                                </h3>
        
                                                <!---->
                                                <!---->
                                                <!---->
                                                <div
                                                    class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                    38,546 open jobs
        
                                                </div>
        
                                                <!---->
                                            </div>
                                            <!---->
                                            <!---->
        
                                        </a>
        
        
        
        
                                    </li>
                                    <li>
        
        
        
        
        
                                        <!---->
        
                                        <a href="https://www.linkedin.com/jobs/freelance-translator-jobs?trk=public_jobs_full-click"
                                            target="_self" data-tracking-control-name="public_jobs_full-click"
                                            data-tracking-will-navigate class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                outline-offset-[4px] base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-search-result-card">
        
        
                                            <!---->
        
                                            <!---->
                                            <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                                <h3
                                                    class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                    Freelance Translator jobs
        
                                                    <!---->
                                                </h3>
        
                                                <!---->
                                                <!---->
                                                <!---->
                                                <div
                                                    class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                    250 open jobs
        
                                                </div>
        
                                                <!---->
                                            </div>
                                            <!---->
                                            <!---->
        
                                        </a>
        
        
        
        
                                    </li>
                                    <li>
        
        
        
        
        
                                        <!---->
        
                                        <a href="https://www.linkedin.com/jobs/engineer-jobs?trk=public_jobs_full-click"
                                            target="_self" data-tracking-control-name="public_jobs_full-click"
                                            data-tracking-will-navigate class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                outline-offset-[4px] base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-search-result-card">
        
        
                                            <!---->
        
                                            <!---->
                                            <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                                <h3
                                                    class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                    Engineer jobs
        
                                                    <!---->
                                                </h3>
        
                                                <!---->
                                                <!---->
                                                <!---->
                                                <div
                                                    class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                    555,845 open jobs
        
                                                </div>
        
                                                <!---->
                                            </div>
                                            <!---->
                                            <!---->
        
                                        </a>
        
        
        
        
                                    </li>
                                    <li>
        
        
        
        
        
                                        <!---->
        
                                        <a href="https://www.linkedin.com/jobs/network-engineer-jobs?trk=public_jobs_full-click"
                                            target="_self" data-tracking-control-name="public_jobs_full-click"
                                            data-tracking-will-navigate class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                outline-offset-[4px] base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-search-result-card">
        
        
                                            <!---->
        
                                            <!---->
                                            <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                                <h3
                                                    class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                    Network Engineer jobs
        
                                                    <!---->
                                                </h3>
        
                                                <!---->
                                                <!---->
                                                <!---->
                                                <div
                                                    class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                    173,828 open jobs
        
                                                </div>
        
                                                <!---->
                                            </div>
                                            <!---->
                                            <!---->
        
                                        </a>
        
        
        
        
                                    </li>
                                    <li>
        
        
        
        
        
                                        <!---->
        
                                        <a href="https://www.linkedin.com/jobs/translator-jobs?trk=public_jobs_full-click"
                                            target="_self" data-tracking-control-name="public_jobs_full-click"
                                            data-tracking-will-navigate class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                outline-offset-[4px] base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-search-result-card">
        
        
                                            <!---->
        
                                            <!---->
                                            <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                                <h3
                                                    class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                    Translator jobs
        
                                                    <!---->
                                                </h3>
        
                                                <!---->
                                                <!---->
                                                <!---->
                                                <div
                                                    class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                    16,933 open jobs
        
                                                </div>
        
                                                <!---->
                                            </div>
                                            <!---->
                                            <!---->
        
                                        </a>
        
        
        
        
                                    </li>
                                    <li>
        
        
        
        
        
                                        <!---->
        
                                        <a href="https://www.linkedin.com/jobs/cyber-security-specialist-jobs?trk=public_jobs_full-click"
                                            target="_self" data-tracking-control-name="public_jobs_full-click"
                                            data-tracking-will-navigate class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                outline-offset-[4px] base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-search-result-card">
        
        
                                            <!---->
        
                                            <!---->
                                            <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                                <h3
                                                    class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                    Cyber Security Specialist jobs
        
                                                    <!---->
                                                </h3>
        
                                                <!---->
                                                <!---->
                                                <!---->
                                                <div
                                                    class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                    20,744 open jobs
        
                                                </div>
        
                                                <!---->
                                            </div>
                                            <!---->
                                            <!---->
        
                                        </a>
        
        
        
        
                                    </li>
                                    <li>
        
        
        
        
        
                                        <!---->
        
                                        <a href="https://www.linkedin.com/jobs/executive-jobs?trk=public_jobs_full-click"
                                            target="_self" data-tracking-control-name="public_jobs_full-click"
                                            data-tracking-will-navigate class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                outline-offset-[4px] base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-search-result-card">
        
        
                                            <!---->
        
                                            <!---->
                                            <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                                <h3
                                                    class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                    Executive jobs
        
                                                    <!---->
                                                </h3>
        
                                                <!---->
                                                <!---->
                                                <!---->
                                                <div
                                                    class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                    690,514 open jobs
        
                                                </div>
        
                                                <!---->
                                            </div>
                                            <!---->
                                            <!---->
        
                                        </a>
        
        
        
        
                                    </li>
                                    <li>
        
        
        
        
        
                                        <!---->
        
                                        <a href="https://www.linkedin.com/jobs/web-development-team-lead-jobs?trk=public_jobs_full-click"
                                            target="_self" data-tracking-control-name="public_jobs_full-click"
                                            data-tracking-will-navigate class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                outline-offset-[4px] base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-search-result-card">
        
        
                                            <!---->
        
                                            <!---->
                                            <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                                <h3
                                                    class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                    Web Development Team Lead jobs
        
                                                    <!---->
                                                </h3>
        
                                                <!---->
                                                <!---->
                                                <!---->
                                                <div
                                                    class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                    41,220 open jobs
        
                                                </div>
        
                                                <!---->
                                            </div>
                                            <!---->
                                            <!---->
        
                                        </a>
        
        
        
        
                                    </li>
                                    <li>
        
        
        
        
        
                                        <!---->
        
                                        <a href="https://www.linkedin.com/jobs/web-development-consultant-jobs?trk=public_jobs_full-click"
                                            target="_self" data-tracking-control-name="public_jobs_full-click"
                                            data-tracking-will-navigate class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                outline-offset-[4px] base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-search-result-card">
        
        
                                            <!---->
        
                                            <!---->
                                            <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                                <h3
                                                    class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                    Web Development Consultant jobs
        
                                                    <!---->
                                                </h3>
        
                                                <!---->
                                                <!---->
                                                <!---->
                                                <div
                                                    class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                    387 open jobs
        
                                                </div>
        
                                                <!---->
                                            </div>
                                            <!---->
                                            <!---->
        
                                        </a>
        
        
        
        
                                    </li>
                                    <li>
        
        
        
        
        
                                        <!---->
        
                                        <a href="https://www.linkedin.com/jobs/web-integrator-jobs?trk=public_jobs_full-click"
                                            target="_self" data-tracking-control-name="public_jobs_full-click"
                                            data-tracking-will-navigate class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                outline-offset-[4px] base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-search-result-card">
        
        
                                            <!---->
        
                                            <!---->
                                            <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                                <h3
                                                    class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                    Web Integrator jobs
        
                                                    <!---->
                                                </h3>
        
                                                <!---->
                                                <!---->
                                                <!---->
                                                <div
                                                    class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                    8,847 open jobs
        
                                                </div>
        
                                                <!---->
                                            </div>
                                            <!---->
                                            <!---->
        
                                        </a>
        
        
        
        
                                    </li>
                                    <li>
        
        
        
        
        
                                        <!---->
        
                                        <a href="https://www.linkedin.com/jobs/junior-web-developer-jobs?trk=public_jobs_full-click"
                                            target="_self" data-tracking-control-name="public_jobs_full-click"
                                            data-tracking-will-navigate class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                outline-offset-[4px] base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-search-result-card">
        
        
                                            <!---->
        
                                            <!---->
                                            <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                                <h3
                                                    class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                    Junior Web Developer jobs
        
                                                    <!---->
                                                </h3>
        
                                                <!---->
                                                <!---->
                                                <!---->
                                                <div
                                                    class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                    8,869 open jobs
        
                                                </div>
        
                                                <!---->
                                            </div>
                                            <!---->
                                            <!---->
        
                                        </a>
        
        
        
        
                                    </li>
                                    <li>
        
        
        
        
        
                                        <!---->
        
                                        <a href="https://www.linkedin.com/jobs/web-development-intern-jobs?trk=public_jobs_full-click"
                                            target="_self" data-tracking-control-name="public_jobs_full-click"
                                            data-tracking-will-navigate class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                outline-offset-[4px] base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-search-result-card">
        
        
                                            <!---->
        
                                            <!---->
                                            <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                                <h3
                                                    class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                    Web Development Intern jobs
        
                                                    <!---->
                                                </h3>
        
                                                <!---->
                                                <!---->
                                                <!---->
                                                <div
                                                    class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                    5,464 open jobs
        
                                                </div>
        
                                                <!---->
                                            </div>
                                            <!---->
                                            <!---->
        
                                        </a>
        
        
        
        
                                    </li>
                                    <li>
        
        
        
        
        
                                        <!---->
        
                                        <a href="https://www.linkedin.com/jobs/web-application-developer-jobs?trk=public_jobs_full-click"
                                            target="_self" data-tracking-control-name="public_jobs_full-click"
                                            data-tracking-will-navigate class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                outline-offset-[4px] base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-search-result-card">
        
        
                                            <!---->
        
                                            <!---->
                                            <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                                <h3
                                                    class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                    Web Application Developer jobs
        
                                                    <!---->
                                                </h3>
        
                                                <!---->
                                                <!---->
                                                <!---->
                                                <div
                                                    class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                    15,738 open jobs
        
                                                </div>
        
                                                <!---->
                                            </div>
                                            <!---->
                                            <!---->
        
                                        </a>
        
        
        
        
                                    </li>
                                    <li>
        
        
        
        
        
                                        <!---->
        
                                        <a href="https://www.linkedin.com/jobs/html-developer-jobs?trk=public_jobs_full-click"
                                            target="_self" data-tracking-control-name="public_jobs_full-click"
                                            data-tracking-will-navigate class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                outline-offset-[4px] base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-search-result-card">
        
        
                                            <!---->
        
                                            <!---->
                                            <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                                <h3
                                                    class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                    HTML Developer jobs
        
                                                    <!---->
                                                </h3>
        
                                                <!---->
                                                <!---->
                                                <!---->
                                                <div
                                                    class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                    10,363 open jobs
        
                                                </div>
        
                                                <!---->
                                            </div>
                                            <!---->
                                            <!---->
        
                                        </a>
        
        
        
        
                                    </li>
                                    <li>
        
        
        
        
        
                                        <!---->
        
                                        <a href="https://www.linkedin.com/jobs/wordpress-developer-jobs?trk=public_jobs_full-click"
                                            target="_self" data-tracking-control-name="public_jobs_full-click"
                                            data-tracking-will-navigate class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                outline-offset-[4px] base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-search-result-card">
        
        
                                            <!---->
        
                                            <!---->
                                            <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                                <h3
                                                    class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                    Wordpress Developer jobs
        
                                                    <!---->
                                                </h3>
        
                                                <!---->
                                                <!---->
                                                <!---->
                                                <div
                                                    class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                    9,607 open jobs
        
                                                </div>
        
                                                <!---->
                                            </div>
                                            <!---->
                                            <!---->
        
                                        </a>
        
        
        
        
                                    </li>
                                    <li>
        
        
        
        
        
                                        <!---->
        
                                        <a href="https://www.linkedin.com/jobs/web-development-specialist-jobs?trk=public_jobs_full-click"
                                            target="_self" data-tracking-control-name="public_jobs_full-click"
                                            data-tracking-will-navigate class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                outline-offset-[4px] base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-search-result-card">
        
        
                                            <!---->
        
                                            <!---->
                                            <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                                <h3
                                                    class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                    Web Development Specialist jobs
        
                                                    <!---->
                                                </h3>
        
                                                <!---->
                                                <!---->
                                                <!---->
                                                <div
                                                    class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                    227,596 open jobs
        
                                                </div>
        
                                                <!---->
                                            </div>
                                            <!---->
                                            <!---->
        
                                        </a>
        
        
        
        
                                    </li>
                                    <li>
        
        
        
        
        
                                        <!---->
        
                                        <a href="https://www.linkedin.com/jobs/developer-internship-jobs?trk=public_jobs_full-click"
                                            target="_self" data-tracking-control-name="public_jobs_full-click"
                                            data-tracking-will-navigate class="base-card relative w-full hover:no-underline focus:no-underline
                base-card--link
                outline-offset-[4px] base-aside-card flex my-1.5
                
                base-aside-card--link
                 aside-job-search-result-card">
        
        
                                            <!---->
        
                                            <!---->
                                            <div class="base-aside-card__info self-center pl-1 flex flex-col flex-1">
                                                <h3
                                                    class="base-aside-card__title font-sans text-md font-bold text-color-text relative">
        
                                                    Developer Internship jobs
        
                                                    <!---->
                                                </h3>
        
                                                <!---->
                                                <!---->
                                                <!---->
                                                <div
                                                    class="base-aside-card__metadata font-sans text-sm leading-open font-regular text-color-text-low-emphasis">
        
                                                    362 open jobs
        
                                                </div>
        
                                                <!---->
                                            </div>
                                            <!---->
                                            <!---->
        
                                        </a>
        
        
        
        
                                    </li>
        
                                </ul>
        
                                <button class="show-more-less__button show-more-less__more-button show-more-less-button
                        " aria-expanded="false" aria-label="Show more similar searches" data-tracking-control-name="public_jobs_show_more">
                        Show more
                      <icon class="show-more-less__button--chevron show-more-less-button-icon" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/cyolgscd0imw2ldqppkrb84vo"></icon>
                    </button>
        
                                <button class="show-more-less__button show-more-less__less-button show-more-less-button
                        show-more-less__button--hide" aria-expanded="false" aria-label="Show fewer similar searches" data-tracking-control-name="public_jobs_show_more">
                        Show less
                      <icon class="show-more-less__button--chevron show-more-less-button-icon" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/4chtt12k98xwnba1nimld2oyg"></icon>
                    </button>
                            </div>
        
        
                        </div>
                    </section>
        
        
        
                    <section class="aside-section-container mb-4">
        
                        <!---->
                        <!---->
                        <div class="aside-section-container__content break-words">
        
        
        
        
        
        
                            <section
                                class="content-hub-cta container-lined p-2 max-w-[300px] font-sans text-color-text !max-w-none">
                                <div class="flex flex-row">
                                    <img class="content-hub-cta__img block mr-1.5 w-6 h-6" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/c8ms9smqq4fefx1fgb22l0eus" alt>
                                    <h2 class="content-hub-cta__title text-lg font-bold m-0">
                                        Explore collaborative articles
                                    </h2>
                                </div>
                                <p class="content-hub-cta__body text-sm font-light leading-open my-1">
                                    We’re unlocking community knowledge in a new way. Experts add insights directly into each
                                    article, started with the help of AI.
                                </p>
                                <a href="https://www.linkedin.com/pulse/topics/home/"
                                    class="content-hub-cta__btn btn-md btn-secondary-emphasis text-md font-bold mt-1 block box-border"
                                    data-tracking-control-name="public_jobs_content-hub-cta" data-tracking-will-navigate>
                                    Explore More
                                </a>
                            </section>
        
        
                        </div>
                    </section>
        
        
        
                </section>
            </main>
        
            <div class="pre-footer ">
        
        
        
                <section class="related-jserps">
        
        
        
                    <section class="tw-expandable-linkster" data-js-module-id="expandable-linkster">
        
        
        
        
                        <div class="show-more-less">
                            <button class="show-more-less__button show-more-less__more-button show-more-less-button
                        " aria-expanded="false" data-tracking-control-name="public_jobs_show_more">
        
        
                    More searches
                
                      <icon class="show-more-less__button--chevron show-more-less-button-icon" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/cyolgscd0imw2ldqppkrb84vo"></icon>
                    </button>
        
                            <button class="show-more-less__button show-more-less__less-button show-more-less-button
                        show-more-less__button--hide" aria-expanded="false" data-tracking-control-name="public_jobs_show_more">
        
        
                    More searches
                
                      <icon class="show-more-less__button--chevron show-more-less-button-icon" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/4chtt12k98xwnba1nimld2oyg"></icon>
                    </button>
        
                            <ul data-max-num-to-show="0" class="show-more-less__list show-more-less__list--hide-after-0"
                                data-impression-id="public_jobs_show-more-less">
        
        
                                <li>
        
                                    <section class="tw-linkster " data-impression-id="public_jobs_linkster"
                                        data-entity-id="urn:li:jobPosting:4304443390" data-module-name="jd_footer"
                                        data-js-module-id="linkster">
                                        <div
                                            class="max-w-screen-content-max-w w-full flex justify-between my-0 mx-auto mamabear:px-3 babybear:px-2 babybear:flex-col">
        
        
        
        
                                            <div
                                                class="flex-1 w-1/2 pt-2 pr-4 pb-4 pl-0 babybear:pb-2 babybear:w-full babybear:border-b-1 babybear:border-solid babybear:border-color-border-low-emphasis babybear:last:border-b-0">
                                                <!---->
                                                <ul class="my-1">
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/freelance-web-developer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Freelance Web Developer jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/descartes-systems-group-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Descartes Systems Group jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/web-developer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Web Developer jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/frontend-developer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Frontend Developer jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/tractor-supply-company-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Tractor Supply Company jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/javascript-developer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Javascript Developer jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/junior-software-engineer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Junior Software Engineer jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/writer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Writer jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/tata-consultancy-services-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Tata Consultancy Services jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/developer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Developer jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/teksystems-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            TEKsystems jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/junior-developer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Junior Developer jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/the-coca-cola-company-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            The Coca-Cola Company jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/full-stack-engineer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Full Stack Engineer jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/freelance-translator-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Freelance Translator jobs
                                                        </a>
                                                    </li>
                                                </ul>
        
                                                <!---->
                                            </div>
        
        
        
        
        
                                            <div
                                                class="flex-1 w-1/2 pt-2 pr-4 pb-4 pl-0 babybear:pb-2 babybear:w-full babybear:border-b-1 babybear:border-solid babybear:border-color-border-low-emphasis babybear:last:border-b-0">
                                                <!---->
                                                <ul class="my-1">
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/engineer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Engineer jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/network-engineer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Network Engineer jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/fortinet-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Fortinet jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/translator-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Translator jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/cisco-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Cisco jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/cyber-security-specialist-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Cyber Security Specialist jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/capgemini-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Capgemini jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/amazon-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Amazon jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/ibm-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            IBM jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/executive-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Executive jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/google-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Google jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/web-development-team-lead-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Web Development Team Lead jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/web-development-consultant-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Web Development Consultant jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/web-integrator-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Web Integrator jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/junior-web-developer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Junior Web Developer jobs
                                                        </a>
                                                    </li>
                                                </ul>
        
                                                <!---->
                                            </div>
        
        
        
        
        
                                            <div
                                                class="flex-1 w-1/2 pt-2 pr-4 pb-4 pl-0 babybear:pb-2 babybear:w-full babybear:border-b-1 babybear:border-solid babybear:border-color-border-low-emphasis babybear:last:border-b-0">
                                                <!---->
                                                <ul class="my-1">
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/web-development-intern-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Web Development Intern jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/web-application-developer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Web Application Developer jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/html-developer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            HTML Developer jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/wordpress-developer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Wordpress Developer jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/web-development-specialist-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Web Development Specialist jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/developer-internship-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Developer Internship jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/information-programmer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Information Programmer jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/contract-web-developer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Contract Web Developer jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/student-web-developer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Student Web Developer jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/web-programmer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Web Programmer jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/drupal-developer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Drupal Developer jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/php-developer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            PHP Developer jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/back-end-developer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Back End Developer jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/web-development-engineer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Web Development Engineer jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/web-designer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Web Designer jobs
                                                        </a>
                                                    </li>
                                                </ul>
        
                                                <!---->
                                            </div>
        
        
        
        
        
                                            <div
                                                class="flex-1 w-1/2 pt-2 pr-4 pb-4 pl-0 babybear:pb-2 babybear:w-full babybear:border-b-1 babybear:border-solid babybear:border-color-border-low-emphasis babybear:last:border-b-0">
                                                <!---->
                                                <ul class="my-1">
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/coldfusion-developer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Coldfusion Developer jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/database-technician-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Database Technician jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/senior-web-developer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Senior Web Developer jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/webmaster-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Webmaster jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/lead-web-developer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Lead Web Developer jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/senior-php-developer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Senior PHP Developer jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/web-design-intern-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Web Design Intern jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/web-engineer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Web Engineer jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/web-content-administrator-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Web Content Administrator jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/application-development-analyst-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Application Development Analyst jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/software-engineer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Software Engineer jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/web-user-interface-developer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Web User Interface Developer jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/java-web-developer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Java Web Developer jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/ecommerce-developer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            Ecommerce Developer jobs
                                                        </a>
                                                    </li>
                                                    <li class="tw-link-column-item">
        
        
                                                        <a class="link tw-linkster-link"
                                                            href="https://www.linkedin.com/jobs/system-developer-jobs?trk=public_jobs_linkster_link"
                                                            data-js-module-id="link-column-link"
                                                            data-tracking-control-name="public_jobs_linkster_link"
                                                            data-tracking-will-navigate>
                                                            System Developer jobs
                                                        </a>
                                                    </li>
                                                </ul>
        
                                                <!---->
                                            </div>
        
                                        </div>
                                    </section>
        
                                </li>
        
                            </ul>
        
                            <!---->
                        </div>
        
                    </section>
        
                </section>
        
        
        
            </div>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
            <footer class="li-footer bg-transparent w-full ">
                <ul
                    class="li-footer__list flex flex-wrap flex-row items-start justify-start w-full h-auto min-h-[50px] my-[0px] mx-auto py-3 px-2 papabear:p-0">
        
                    <li
                        class="li-footer__item font-sans text-xs text-color-text-solid-secondary flex flex-shrink-0 justify-start p-1 relative w-50% papabear:justify-center papabear:w-auto">
        
                        <span class="sr-only">LinkedIn</span>
                        <icon
                            class="li-footer__copy-logo text-color-logo-brand-alt inline-block self-center h-[14px] w-[56px] mr-1"
                            data-delayed-url="https://static.licdn.com/aero-v1/sc/h/5mebydpuuijm3uhv1q375inqh"></icon>
                        <span class="li-footer__copy-text flex items-center">&copy; 2025</span>
        
                    </li>
        
        
                    <li
                        class="li-footer__item font-sans text-xs text-color-text-solid-secondary flex flex-shrink-0 justify-start p-1 relative w-50% papabear:justify-center papabear:w-auto">
                        <a class="li-footer__item-link flex items-center font-sans text-xs font-bold text-color-text-solid-secondary hover:text-color-link-hover focus:text-color-link-focus"
                            href="https://about.linkedin.com?trk=d_jobs_guest_details_footer-about"
                            data-tracking-control-name="d_jobs_guest_details_footer-about" data-tracking-will-navigate>
        
                            About
        
                        </a>
                    </li>
        
        
                    <li
                        class="li-footer__item font-sans text-xs text-color-text-solid-secondary flex flex-shrink-0 justify-start p-1 relative w-50% papabear:justify-center papabear:w-auto">
                        <a class="li-footer__item-link flex items-center font-sans text-xs font-bold text-color-text-solid-secondary hover:text-color-link-hover focus:text-color-link-focus"
                            href="https://www.linkedin.com/accessibility?trk=d_jobs_guest_details_footer-accessibility"
                            data-tracking-control-name="d_jobs_guest_details_footer-accessibility" data-tracking-will-navigate>
        
                            Accessibility
        
                        </a>
                    </li>
        
        
                    <li
                        class="li-footer__item font-sans text-xs text-color-text-solid-secondary flex flex-shrink-0 justify-start p-1 relative w-50% papabear:justify-center papabear:w-auto">
                        <a class="li-footer__item-link flex items-center font-sans text-xs font-bold text-color-text-solid-secondary hover:text-color-link-hover focus:text-color-link-focus"
                            href="https://www.linkedin.com/legal/user-agreement?trk=d_jobs_guest_details_footer-user-agreement"
                            data-tracking-control-name="d_jobs_guest_details_footer-user-agreement" data-tracking-will-navigate>
        
                            User Agreement
        
                        </a>
                    </li>
        
        
                    <li
                        class="li-footer__item font-sans text-xs text-color-text-solid-secondary flex flex-shrink-0 justify-start p-1 relative w-50% papabear:justify-center papabear:w-auto">
                        <a class="li-footer__item-link flex items-center font-sans text-xs font-bold text-color-text-solid-secondary hover:text-color-link-hover focus:text-color-link-focus"
                            href="https://www.linkedin.com/legal/privacy-policy?trk=d_jobs_guest_details_footer-privacy-policy"
                            data-tracking-control-name="d_jobs_guest_details_footer-privacy-policy" data-tracking-will-navigate>
        
                            Privacy Policy
        
                        </a>
                    </li>
        
        
                    <li
                        class="li-footer__item font-sans text-xs text-color-text-solid-secondary flex flex-shrink-0 justify-start p-1 relative w-50% papabear:justify-center papabear:w-auto">
                        <a class="li-footer__item-link flex items-center font-sans text-xs font-bold text-color-text-solid-secondary hover:text-color-link-hover focus:text-color-link-focus"
                            href="https://www.linkedin.com/legal/california-privacy-disclosure?trk=d_jobs_guest_details_footer-california-privacy-rights-act"
                            data-tracking-control-name="d_jobs_guest_details_footer-california-privacy-rights-act"
                            data-tracking-will-navigate>
        
                            Your California Privacy Choices
        
                        </a>
                    </li>
        
        
                    <li
                        class="li-footer__item font-sans text-xs text-color-text-solid-secondary flex flex-shrink-0 justify-start p-1 relative w-50% papabear:justify-center papabear:w-auto">
                        <a class="li-footer__item-link flex items-center font-sans text-xs font-bold text-color-text-solid-secondary hover:text-color-link-hover focus:text-color-link-focus"
                            href="https://www.linkedin.com/legal/cookie-policy?trk=d_jobs_guest_details_footer-cookie-policy"
                            data-tracking-control-name="d_jobs_guest_details_footer-cookie-policy" data-tracking-will-navigate>
        
                            Cookie Policy
        
                        </a>
                    </li>
        
        
                    <li
                        class="li-footer__item font-sans text-xs text-color-text-solid-secondary flex flex-shrink-0 justify-start p-1 relative w-50% papabear:justify-center papabear:w-auto">
                        <a class="li-footer__item-link flex items-center font-sans text-xs font-bold text-color-text-solid-secondary hover:text-color-link-hover focus:text-color-link-focus"
                            href="https://www.linkedin.com/legal/copyright-policy?trk=d_jobs_guest_details_footer-copyright-policy"
                            data-tracking-control-name="d_jobs_guest_details_footer-copyright-policy"
                            data-tracking-will-navigate>
        
                            Copyright Policy
        
                        </a>
                    </li>
        
        
                    <li
                        class="li-footer__item font-sans text-xs text-color-text-solid-secondary flex flex-shrink-0 justify-start p-1 relative w-50% papabear:justify-center papabear:w-auto">
                        <a class="li-footer__item-link flex items-center font-sans text-xs font-bold text-color-text-solid-secondary hover:text-color-link-hover focus:text-color-link-focus"
                            href="https://brand.linkedin.com/policies?trk=d_jobs_guest_details_footer-brand-policy"
                            data-tracking-control-name="d_jobs_guest_details_footer-brand-policy" data-tracking-will-navigate>
        
                            Brand Policy
        
                        </a>
                    </li>
        
        
                    <li
                        class="li-footer__item font-sans text-xs text-color-text-solid-secondary flex flex-shrink-0 justify-start p-1 relative w-50% papabear:justify-center papabear:w-auto">
                        <a class="li-footer__item-link flex items-center font-sans text-xs font-bold text-color-text-solid-secondary hover:text-color-link-hover focus:text-color-link-focus"
                            href="https://www.linkedin.com/psettings/guest-controls?trk=d_jobs_guest_details_footer-guest-controls"
                            data-tracking-control-name="d_jobs_guest_details_footer-guest-controls" data-tracking-will-navigate>
        
                            Guest Controls
        
                        </a>
                    </li>
        
        
                    <li
                        class="li-footer__item font-sans text-xs text-color-text-solid-secondary flex flex-shrink-0 justify-start p-1 relative w-50% papabear:justify-center papabear:w-auto">
                        <a class="li-footer__item-link flex items-center font-sans text-xs font-bold text-color-text-solid-secondary hover:text-color-link-hover focus:text-color-link-focus"
                            href="https://www.linkedin.com/legal/professional-community-policies?trk=d_jobs_guest_details_footer-community-guide"
                            data-tracking-control-name="d_jobs_guest_details_footer-community-guide"
                            data-tracking-will-navigate>
        
                            Community Guidelines
        
                        </a>
                    </li>
        
        
                    <!---->
        
        
                    <li
                        class="li-footer__item font-sans text-xs text-color-text-solid-secondary flex flex-shrink-0 justify-start p-1 relative w-50% papabear:justify-center papabear:w-auto">
        
        
        
        
        
        
        
        
        
        
                        <div
                            class="collapsible-dropdown collapsible-dropdown--footer collapsible-dropdown--up flex items-center relative hyphens-auto language-selector z-2">
                            <!---->
                            <ul class="collapsible-dropdown__list hidden container-raised absolute w-auto overflow-y-auto flex-col items-stretch z-[9999] bottom-[100%] top-auto"
                                role="menu" tabindex="-1">
        
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="العربية (Arabic)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-ar_AE" data-locale="ar_AE" role="menuitem" lang="ar_AE">
                        العربية (Arabic)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="বাংলা (Bangla)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-bn_IN" data-locale="bn_IN" role="menuitem" lang="bn_IN">
                        বাংলা (Bangla)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="Čeština (Czech)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-cs_CZ" data-locale="cs_CZ" role="menuitem" lang="cs_CZ">
                        Čeština (Czech)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="Dansk (Danish)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-da_DK" data-locale="da_DK" role="menuitem" lang="da_DK">
                        Dansk (Danish)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="Deutsch (German)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-de_DE" data-locale="de_DE" role="menuitem" lang="de_DE">
                        Deutsch (German)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="Ελληνικά (Greek)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-el_GR" data-locale="el_GR" role="menuitem" lang="el_GR">
                        Ελληνικά (Greek)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="English (English) selected" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link--selected" data-tracking-control-name="language-selector-en_US" data-locale="en_US" role="menuitem" lang="en_US">
                        <strong>English (English)</strong>
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="Español (Spanish)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-es_ES" data-locale="es_ES" role="menuitem" lang="es_ES">
                        Español (Spanish)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="فارسی (Persian)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-fa_IR" data-locale="fa_IR" role="menuitem" lang="fa_IR">
                        فارسی (Persian)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="Suomi (Finnish)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-fi_FI" data-locale="fi_FI" role="menuitem" lang="fi_FI">
                        Suomi (Finnish)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="Français (French)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-fr_FR" data-locale="fr_FR" role="menuitem" lang="fr_FR">
                        Français (French)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="हिंदी (Hindi)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-hi_IN" data-locale="hi_IN" role="menuitem" lang="hi_IN">
                        हिंदी (Hindi)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="Magyar (Hungarian)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-hu_HU" data-locale="hu_HU" role="menuitem" lang="hu_HU">
                        Magyar (Hungarian)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="Bahasa Indonesia (Indonesian)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-in_ID" data-locale="in_ID" role="menuitem" lang="in_ID">
                        Bahasa Indonesia (Indonesian)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="Italiano (Italian)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-it_IT" data-locale="it_IT" role="menuitem" lang="it_IT">
                        Italiano (Italian)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="עברית (Hebrew)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-iw_IL" data-locale="iw_IL" role="menuitem" lang="iw_IL">
                        עברית (Hebrew)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="日本語 (Japanese)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-ja_JP" data-locale="ja_JP" role="menuitem" lang="ja_JP">
                        日本語 (Japanese)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="한국어 (Korean)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-ko_KR" data-locale="ko_KR" role="menuitem" lang="ko_KR">
                        한국어 (Korean)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="मराठी (Marathi)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-mr_IN" data-locale="mr_IN" role="menuitem" lang="mr_IN">
                        मराठी (Marathi)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="Bahasa Malaysia (Malay)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-ms_MY" data-locale="ms_MY" role="menuitem" lang="ms_MY">
                        Bahasa Malaysia (Malay)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="Nederlands (Dutch)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-nl_NL" data-locale="nl_NL" role="menuitem" lang="nl_NL">
                        Nederlands (Dutch)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="Norsk (Norwegian)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-no_NO" data-locale="no_NO" role="menuitem" lang="no_NO">
                        Norsk (Norwegian)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="ਪੰਜਾਬੀ (Punjabi)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-pa_IN" data-locale="pa_IN" role="menuitem" lang="pa_IN">
                        ਪੰਜਾਬੀ (Punjabi)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="Polski (Polish)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-pl_PL" data-locale="pl_PL" role="menuitem" lang="pl_PL">
                        Polski (Polish)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="Português (Portuguese)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-pt_BR" data-locale="pt_BR" role="menuitem" lang="pt_BR">
                        Português (Portuguese)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="Română (Romanian)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-ro_RO" data-locale="ro_RO" role="menuitem" lang="ro_RO">
                        Română (Romanian)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="Русский (Russian)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-ru_RU" data-locale="ru_RU" role="menuitem" lang="ru_RU">
                        Русский (Russian)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="Svenska (Swedish)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-sv_SE" data-locale="sv_SE" role="menuitem" lang="sv_SE">
                        Svenska (Swedish)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="తెలుగు (Telugu)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-te_IN" data-locale="te_IN" role="menuitem" lang="te_IN">
                        తెలుగు (Telugu)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="ภาษาไทย (Thai)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-th_TH" data-locale="th_TH" role="menuitem" lang="th_TH">
                        ภาษาไทย (Thai)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="Tagalog (Tagalog)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-tl_PH" data-locale="tl_PH" role="menuitem" lang="tl_PH">
                        Tagalog (Tagalog)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="Türkçe (Turkish)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-tr_TR" data-locale="tr_TR" role="menuitem" lang="tr_TR">
                        Türkçe (Turkish)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="Українська (Ukrainian)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-uk_UA" data-locale="uk_UA" role="menuitem" lang="uk_UA">
                        Українська (Ukrainian)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="Tiếng Việt (Vietnamese)" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-vi_VN" data-locale="vi_VN" role="menuitem" lang="vi_VN">
                        Tiếng Việt (Vietnamese)
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="简体中文 (Chinese (Simplified))" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-zh_CN" data-locale="zh_CN" role="menuitem" lang="zh_CN">
                        简体中文 (Chinese (Simplified))
                    </button>
                                </li>
                                <li class="language-selector__item" role="presentation">
                                    <!-- Adding aria-label to both the li and the button because screen reader focus goes to button on desktop and li on mobile-->
                                    <button aria-label="正體中文 (Chinese (Traditional))" class="font-sans text-xs link block py-[5px] px-2 w-full hover:cursor-pointer hover:bg-color-action hover:text-color-text-on-dark focus:bg-color-action focus:text-color-text-on-dark
                        language-selector__link !font-regular" data-tracking-control-name="language-selector-zh_TW" data-locale="zh_TW" role="menuitem" lang="zh_TW">
                        正體中文 (Chinese (Traditional))
                    </button>
                                </li>
                                <!---->
                            </ul>
        
        
                            <button class="language-selector__button select-none relative pr-2 font-sans text-xs font-bold text-color-text-low-emphasis hover:text-color-link-hover hover:cursor-pointer focus:text-color-link-focus focus:outline-dotted focus:outline-1" aria-expanded="false" data-tracking-control-name="footer-lang-dropdown_trigger">
                  <span class="language-selector__label-text mr-0.5 break-words">
                    Language
                  </span>
                  <icon class="language-selector__label-chevron w-2 h-2 absolute top-0 right-0" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/cyolgscd0imw2ldqppkrb84vo"></icon>
                </button>
        
                        </div>
        
        
        
                    </li>
        
                </ul>
        
                <!---->
            </footer>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
            <!---->
        
        
            <div class="guest-upsells">
        
        
        
        
                <form class="google-auth base-google-auth" action="https://www.linkedin.com/uas/login-submit" method="post">
                    <input name="loginCsrfParam" value="bacd1dd4-3ebe-42a1-8cc3-6bc18ca70c81" type="hidden">
                    <input name="session_redirect" value="https://www.linkedin.com/jobs/view/4304443390" type="hidden">
                    <input name="trk" value="public_jobs_google-one-tap-submit" type="hidden">
                    <div
                        class="google-one-tap__module hidden fixed flex flex-col items-center top-[20px] right-[20px] z-[9999]">
                        <div
                            class="google-auth__tnc-container hidden relative top-2 bg-color-background-container-tint pl-2 pr-1 pt-2 pb-3 w-[375px] rounded-md shadow-2xl">
                            <p class="text-md font-bold text-color-text">
                                Agree & Join LinkedIn
                            </p>
        
        
        
                            <p class="linkedin-tc__text text-color-text-low-emphasis text-xs pb-2 !text-sm !text-color-text"
                                data-impression-id="public_jobs_one-tap-skip-tc-text">
                                By clicking Continue to join or sign in, you agree to LinkedIn’s <a
                                    href="/legal/user-agreement?trk=linkedin-tc_auth-button_user-agreement" target="_blank"
                                    data-tracking-control-name="linkedin-tc_auth-button_user-agreement"
                                    data-tracking-will-navigate="true">User Agreement</a>, <a
                                    href="/legal/privacy-policy?trk=linkedin-tc_auth-button_privacy-policy" target="_blank"
                                    data-tracking-control-name="linkedin-tc_auth-button_privacy-policy"
                                    data-tracking-will-navigate="true">Privacy Policy</a>, and <a
                                    href="/legal/cookie-policy?trk=linkedin-tc_auth-button_cookie-policy" target="_blank"
                                    data-tracking-control-name="linkedin-tc_auth-button_cookie-policy"
                                    data-tracking-will-navigate="true">Cookie Policy</a>.
                            </p>
        
                        </div>
                        <div data-tracking-control-name="public_jobs_google-one-tap" id="google-one-tap__container"></div>
                    </div>
        
                    <div class="loader loader--full-screen">
                        <div class="loader__container mb-2 overflow-hidden">
                            <icon class="loader__icon inline-block loader__icon--default text-color-progress-loading"
                                data-delayed-url="https://static.licdn.com/aero-v1/sc/h/ddi43qwelxeqjxdd45pe3fvs1"
                                data-svg-class-name="loader__icon-svg--large fill-currentColor h-[60px] min-h-[60px] w-[60px] min-w-[60px]">
                            </icon>
                        </div>
                    </div>
        
                </form>
                <script data-delayed-url="https://static.licdn.com/aero-v1/sc/h/29rdkxlvag0d3cpj96fiilbju"
                    data-module-id="google-gsi-lib" data-track-latency></script>
                <code id="isLinkedInAppWebView" style="display: none"><!--false--></code>
                <code id="shouldRemoveUndefinedValues" style="display: none"><!--false--></code>
                <code id="isItpSupportEnabled" style="display: none"><!--false--></code>
                <code id="tncFlow" style="display: none"><!--"control"--></code>
                <code id="isGoogleAuthButtonLocaleSupportEnabled" style="display: none"><!--true--></code>
                <code id="gsiLocale" style="display: none"><!--"en_US"--></code>
        
        
        
        
        
        
        
        
        
        
                <div class="contextual-sign-in-modal base-contextual-sign-in-modal"
                    data-impression-id="public_jobs_contextual-sign-in-modal" data-cool-off-enabled data-show-on-page-load>
                    <!---->
        
        
        
                    <div class>
                        <!---->
                        <div id="base-contextual-sign-in-modal" class="modal modal--contextual-sign-in"
                            data-outlet="base-contextual-sign-in-modal">
                            <!---->
                            <div class="modal__overlay flex items-center bg-color-background-scrim justify-center fixed bottom-0 left-0 right-0 top-0 opacity-0 invisible pointer-events-none z-[1000] transition-[opacity] ease-[cubic-bezier(0.25,0.1,0.25,1.0)] duration-[0.17s]
                    py-4
                    " aria-hidden="true">
                                <section aria-modal="true" role="dialog"
                                    aria-labelledby="base-contextual-sign-in-modal-modal-header" tabindex="-1" class="max-h-full modal__wrapper overflow-auto p-0 bg-color-surface max-w-[1128px] min-h-[160px] relative scale-[0.25] shadow-sm shadow-color-border-faint transition-[transform] ease-[cubic-bezier(0.25,0.1,0.25,1.0)] duration-[0.33s] focus:outline-0
                      
                      w-[1128px] mamabear:w-[744px] babybear:w-[360px]
                      
                      rounded-md">
        
                                    <button class="modal__dismiss btn-tertiary h-[40px] w-[40px] p-0 rounded-full indent-0
                          contextual-sign-in-modal__modal-dismiss absolute right-0 m-[20px] cursor-pointer" aria-label="Dismiss" data-tracking-control-name="public_jobs_contextual-sign-in-modal_modal_dismiss">
                        <icon class="contextual-sign-in-modal__modal-dismiss-icon" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/gs508lg3t2o81tq7pmcgn6m2"></icon>
                      </button>
        
                                    <div class="modal__main w-full">
        
                                        <div
                                            class="contextual-sign-in-modal__screen contextual-sign-in-modal__context-screen flex flex-col my-4 mx-3">
        
        
                                            <img class="inline-block relative
                  
                  w-16 h-16
                   contextual-sign-in-modal__img m-auto" data-delayed-url="https://media.licdn.com/dms/image/v2/D560BAQGKqLvQGwC3zg/company-logo_100_100/B56ZfRMtH6HUAU-/0/1751561458436/dataannotationtech_logo?e=2147483647&amp;v=beta&amp;t=tW1D6LXbvVVnNgn7S9LDHUSmbWTU7JaGEjyBOihkbSg" data-ghost-classes="bg-color-entity-ghost-background" data-ghost-url="https://static.licdn.com/aero-v1/sc/h/cs8pjfgyw96g44ln9r7tct85f" alt>
        
                                            <h2 class="contextual-sign-in-modal__context-screen-title font-bold font-sans text-xl text-color-text my-2 mx-4 text-center"
                                                id="base-contextual-sign-in-modal-modal-header">
                                                Sign in to see who you already know at DataAnnotation
                                            </h2>
                                            <!---->
                                            <!---->
                                            <div
                                                class="contextual-sign-in-modal__btn-container m-auto w-[320px] babybear:w-full">
                                                <!---->
        
                                                <div class="w-full max-w-[400px] mx-auto">
        
        
        
                                                    <div class="google-auth-button">
                                                        <!---->
                                                        <div class="google-auth-button__placeholder mx-auto
                  " data-theme="filled_blue" data-logo-alignment="center" data-locale="en_US" role="button"
                                                            aria-label="Continue with google"></div>
                                                        <!---->
                                                    </div>
        
                                                </div>
        
        
        
        
        
        
        
        
        
        
        
                                                <div class="sign-in-modal"
                                                    data-impression-id="public_jobs_contextual-sign-in-modal_sign-in-modal">
        
        
        
        
                                                    <button class="sign-in-modal__outlet-btn cursor-pointer btn-md btn-primary btn-secondary" data-tracking-client-ingraph data-tracking-control-name="public_jobs_contextual-sign-in-modal_sign-in-modal_outlet-button" data-modal="base-sign-in-modal">
        <!---->              Sign in
                  </button>
        
        
        
        
        
        
                                                    <div class>
                                                        <!---->
                                                        <div id="base-sign-in-modal" class="modal modal--sign-in"
                                                            data-outlet="base-sign-in-modal">
                                                            <!---->
                                                            <div class="modal__overlay flex items-center bg-color-background-scrim justify-center fixed bottom-0 left-0 right-0 top-0 opacity-0 invisible pointer-events-none z-[1000] transition-[opacity] ease-[cubic-bezier(0.25,0.1,0.25,1.0)] duration-[0.17s]
                    py-4
                    " aria-hidden="true">
                                                                <section aria-modal="true" role="dialog"
                                                                    aria-labelledby="base-sign-in-modal-modal-header"
                                                                    tabindex="-1" class="max-h-full modal__wrapper overflow-auto p-0 bg-color-surface max-w-[1128px] min-h-[160px] relative scale-[0.25] shadow-sm shadow-color-border-faint transition-[transform] ease-[cubic-bezier(0.25,0.1,0.25,1.0)] duration-[0.33s] focus:outline-0
                      
                      w-[1128px] mamabear:w-[744px] babybear:w-[360px]
                      
                      rounded-md">
        
                                                                    <button class="modal__dismiss btn-tertiary h-[40px] w-[40px] p-0 rounded-full indent-0 sign-in-modal__dismiss absolute right-0 cursor-pointer m-[20px]" aria-label="Dismiss" data-tracking-control-name="public_jobs_contextual-sign-in-modal_sign-in-modal_dismiss">
                      <icon class="sign-in-modal__dismiss-icon" data-delayed-url="https://static.licdn.com/aero-v1/sc/h/gs508lg3t2o81tq7pmcgn6m2"></icon>
                    </button>
        
                                                                    <div class="modal__main w-full">
        
                                                                        <div class="sign-in-modal__screen flex flex-col py-4 w-[513px] babybear:w-full
                      px-3">
                                                                            <h2 class="sign-in-modal__header font-sans text-display-md text-color-text
                        ">
                                                                                Welcome back
                                                                            </h2>
        
        
        
        
        
        
        
        
        
        
        
        
                                                                            <code id="i18n_sign_in_form_show_text" style="display: none"><!--"Show"--></code>
                                                                            <code id="i18n_sign_in_form_show_label" style="display: none"><!--"Show your LinkedIn password"--></code>
                                                                            <code id="i18n_sign_in_form_hide_text" style="display: none"><!--"Hide"--></code>
                                                                            <code id="i18n_sign_in_form_hide_label" style="display: none"><!--"Hide your LinkedIn password"--></code>
        
        
                                                                            <code id="i18n_username_error_empty" style="display: none"><!--"Please enter an email address or phone number"--></code>
        
                                                                            <code id="i18n_username_error_too_long" style="display: none"><!--"Email or phone number must be between 3 to 128 characters"--></code>
                                                                            <code id="i18n_username_error_too_short" style="display: none"><!--"Email or phone number must be between 3 to 128 characters"--></code>
        
        
                                                                            <code id="i18n_password_error_empty" style="display: none"><!--"Please enter a password"--></code>
        
                                                                            <code id="i18n_password_error_too_short" style="display: none"><!--"The password you provided must have at least 6 characters"--></code>
        
                                                                            <code id="i18n_password_error_too_long" style="display: none"><!--"The password you provided must have at most 400 characters"--></code>
        
                                                                            <!---->
                                                                            <form data-id="sign-in-form"
                                                                                action="https://www.linkedin.com/uas/login-submit"
                                                                                method="post" novalidate class="mt-1.5 mb-2">
                                                                                <input name="loginCsrfParam" value="bacd1dd4-3ebe-42a1-8cc3-6bc18ca70c81" type="hidden">
        
                                                                                <div class="flex flex-col">
        
                                                                                    <div class="mt-1.5"
                                                                                        data-js-module-id="guest-input">
                                                                                        <div class="flex flex-col">
                                                                                            <label class="input-label mb-1" for="base-sign-in-modal_session_key">
                  Email or phone
                </label>
                                                                                            <div class="text-input flex">
                                                                                                <input class="text-color-text font-sans text-md outline-0 bg-color-transparent w-full" autocomplete="username" id="base-sign-in-modal_session_key" name="session_key" required data-tracking-control-name="public_jobs_contextual-sign-in-modal_sign-in-modal_sign-in-session-key" data-tracking-client-ingraph type="text">
        
                </div>
                                                                                            </div>
        
                                                                                            <p class="input-helper mt-1.5"
                                                                                                for="base-sign-in-modal_session_key"
                                                                                                role="alert"
                                                                                                data-js-module-id="guest-input__message">
                                                                                            </p>
                                                                                        </div>
        
        
        
                                                                                        <div class="mt-1.5"
                                                                                            data-js-module-id="guest-input">
                                                                                            <div class="flex flex-col">
                                                                                                <label class="input-label mb-1" for="base-sign-in-modal_session_password">
                  Password
                </label>
                                                                                                <div class="text-input flex">
                                                                                                    <input class="text-color-text font-sans text-md outline-0 bg-color-transparent w-full" autocomplete="current-password" id="base-sign-in-modal_session_password" name="session_password" required data-tracking-control-name="public_jobs_contextual-sign-in-modal_sign-in-modal_sign-in-password" data-tracking-client-ingraph type="password">
        
                                                                                                    <button aria-live="assertive" aria-relevant="text" data-id="sign-in-form__password-visibility-toggle" class="font-sans text-md font-bold text-color-action z-10 ml-[12px] hover:cursor-pointer" aria-label="Show your LinkedIn password" data-tracking-control-name="public_jobs_contextual-sign-in-modal_sign-in-modal_sign-in-password-visibility-toggle-btn" type="button">Show</button>
        
                                                                                                </div>
                                                                                            </div>
        
                                                                                            <p class="input-helper mt-1.5"
                                                                                                for="base-sign-in-modal_session_password"
                                                                                                role="alert"
                                                                                                data-js-module-id="guest-input__message">
                                                                                            </p>
                                                                                        </div>
        
        
                                                                                        <input name="session_redirect" value="https://www.linkedin.com/jobs/view/4304443390" type="hidden">
        
                                                                                        <!---->
                                                                                    </div>
        
                                                                                    <div data-id="sign-in-form__footer" class="flex justify-between
                  sign-in-form__footer--full-width">
                                                                                        <a data-id="sign-in-form__forgot-password"
                                                                                            class="font-sans text-md font-bold link leading-regular
                    sign-in-form__forgot-password--full-width" href="https://www.linkedin.com/uas/request-password-reset?trk=public_jobs_contextual-sign-in-modal_sign-in-modal_forgot_password"
                                                                                            data-tracking-control-name="public_jobs_contextual-sign-in-modal_sign-in-modal_forgot_password"
                                                                                            data-tracking-will-navigate>Forgot
                                                                                            password?</a>
        
                                                                                        <!---->
                                                                                        <input name="trk" value="public_jobs_contextual-sign-in-modal_sign-in-modal_sign-in-submit" type="hidden">
                                                                                        <button class="btn-md btn-primary flex-shrink-0 cursor-pointer
                    sign-in-form__submit-btn--full-width" data-id="sign-in-form__submit-btn" data-tracking-control-name="public_jobs_contextual-sign-in-modal_sign-in-modal_sign-in-submit-btn" data-tracking-client-ingraph data-tracking-litms type="submit">
                  Sign in
                </button>
                                                                                    </div>
                                                                                    <div
                                                                                        class="sign-in-form__divider left-right-divider pt-2 pb-3">
                                                                                        <p
                                                                                            class="sign-in-form__divider-text font-sans text-sm text-color-text px-2">
                                                                                            or
                                                                                        </p>
                                                                                    </div>
                                                                            </form>
                                                                            <div class="w-full max-w-[400px] mx-auto">
        
        
        
                                                                                <div class="google-auth-button"
                                                                                    data-tracking-control-name="public_jobs_contextual-sign-in-modal_sign-in-modal_google-auth-button"
                                                                                    data-tracking-client-ingraph>
        
        
        
                                                                                    <p class="linkedin-tc__text text-color-text-low-emphasis text-xs pb-2"
                                                                                        data-impression-id="public_jobs_contextual-sign-in-modal_sign-in-modal__button-skip-tc-text">
                                                                                        By clicking Continue to join or sign in,
                                                                                        you agree to LinkedIn’s <a
                                                                                            href="/legal/user-agreement?trk=public_jobs_contextual-sign-in-modal_sign-in-modal_auth-button_user-agreement"
                                                                                            target="_blank"
                                                                                            data-tracking-control-name="public_jobs_contextual-sign-in-modal_sign-in-modal_auth-button_user-agreement"
                                                                                            data-tracking-will-navigate="true">User
                                                                                            Agreement</a>, <a
                                                                                            href="/legal/privacy-policy?trk=public_jobs_contextual-sign-in-modal_sign-in-modal_auth-button_privacy-policy"
                                                                                            target="_blank"
                                                                                            data-tracking-control-name="public_jobs_contextual-sign-in-modal_sign-in-modal_auth-button_privacy-policy"
                                                                                            data-tracking-will-navigate="true">Privacy
                                                                                            Policy</a>, and <a
                                                                                            href="/legal/cookie-policy?trk=public_jobs_contextual-sign-in-modal_sign-in-modal_auth-button_cookie-policy"
                                                                                            target="_blank"
                                                                                            data-tracking-control-name="public_jobs_contextual-sign-in-modal_sign-in-modal_auth-button_cookie-policy"
                                                                                            data-tracking-will-navigate="true">Cookie
                                                                                            Policy</a>.
                                                                                    </p>
        
                                                                                    <div class="google-auth-button__placeholder mx-auto
                  google-auth-button__placeholder--black-border" data-theme="outline" data-logo-alignment="center"
                                                                                        data-locale="en_US" role="button"
                                                                                        aria-label="Continue with google"
                                                                                        data-safe-to-skip-tnc-redirect></div>
                                                                                    <!---->
                                                                                </div>
        
                                                                            </div>
                                                                            <!---->
                                                                            <p class="sign-in-modal__join-now m-auto font-sans text-md text-color-text
                          mt-2">
                                                                                New to LinkedIn? <a
                                                                                    href="https://www.linkedin.com/signup/cold-join?source=jobs_registration&trk=public_jobs_contextual-sign-in-modal_sign-in-modal_join-link"
                                                                                    data-tracking-control-name="public_jobs_contextual-sign-in-modal_sign-in-modal_join-link"
                                                                                    data-tracking-will-navigate="true"
                                                                                    class="sign-in-modal__join-link">Join
                                                                                    now</a>
                                                                            </p>
                                                                        </div>
        
                                                                    </div>
        
                                                                    <!---->
                                                                </section>
                                                            </div>
                                                        </div>
                                                    </div>
        
                                                    <!---->
                                                </div>
        
        
        
                                                <div class="contextual-sign-in-modal__divider left-right-divider">
                                                    <p
                                                        class="contextual-sign-in-modal__divider-text font-sans text-sm text-color-text px-2">
                                                        or
                                                    </p>
                                                </div>
        
        
                                            </div>
                                            <p
                                                class="contextual-sign-in-modal__join-now m-auto font-sans text-md text-color-text my-1">
                                                New to LinkedIn? <a
                                                    href="https://www.linkedin.com/signup/cold-join?source=jobs_registration&trk=public_jobs_contextual-sign-in-modal_join-link"
                                                    data-tracking-control-name="public_jobs_contextual-sign-in-modal_join-link"
                                                    data-tracking-will-navigate="true"
                                                    class="contextual-sign-in-modal__join-link">Join now</a>
                                            </p>
        
        
        
                                            <p class="linkedin-tc__text text-color-text-low-emphasis text-xs pb-2 contextual-sign-in-modal__terms-and-conditions m-auto w-[320px] pt-2 babybear:w-full"
                                                data-impression-id="linkedin-tc__button-skip-tc-text">
                                                By clicking Continue to join or sign in, you agree to LinkedIn’s <a
                                                    href="/legal/user-agreement?trk=linkedin-tc_auth-button_user-agreement"
                                                    target="_blank"
                                                    data-tracking-control-name="linkedin-tc_auth-button_user-agreement"
                                                    data-tracking-will-navigate="true">User Agreement</a>, <a
                                                    href="/legal/privacy-policy?trk=linkedin-tc_auth-button_privacy-policy"
                                                    target="_blank"
                                                    data-tracking-control-name="linkedin-tc_auth-button_privacy-policy"
                                                    data-tracking-will-navigate="true">Privacy Policy</a>, and <a
                                                    href="/legal/cookie-policy?trk=linkedin-tc_auth-button_cookie-policy"
                                                    target="_blank"
                                                    data-tracking-control-name="linkedin-tc_auth-button_cookie-policy"
                                                    data-tracking-will-navigate="true">Cookie Policy</a>.
                                            </p>
        
                                        </div>
        
                                    </div>
        
                                    <!---->
                                </section>
                            </div>
                        </div>
                    </div>
        
                    <!---->
                    <!---->
                </div>
        
        
        
        
        
        
        
        
        
        
                <!---->
            </div>
            <code id="disableOneTapOnInitIfCsm" style="display: none"><!--false--></code>
        
            <!---->
        
        
            <div id="toasts" class="toasts fixed z-8 babybear:right-4 mamabear:right-4 papabear:min-h-[96px] invisible
                top:auto bottom-4 left-4 papabear:w-[400px]
                toasts--bottom" type="bottom">
        
        
                <template id="toast-template">
                    <div class="toast container-raised flex
                  toast--bottom
                  transition ease-accelerate duration-xxslow
                  " data-id="toast">
                        <div class="toast__message flex flex-1 babybear:items-center mamabear:items-center papabear:items-start py-2 px-1.5"
                            data-id="toast__message" role="alert" tabindex="-1">
                            <div class="toast__message-content-container" data-id="toast__message-content-container">
                                <p class="toast__message-content font-sans text-sm opacity-90 inline babybear:self-center mamabear:self-center papabear:self-start"
                                    data-id="toast__message-content"></p>
                            </div>
                        </div>
                        <button class="toast__dismiss-btn cursor-pointer babybear:self-center mamabear:self-center papabear:self-start pt-3 pb-2 papabear:py-2 pl-0.5 pr-0" data-id="toast__dismiss-btn" aria-label="Close">
                  <svg width="24" height="24" class="fill-color-icon"><path d="M13 4.32 9.31 8 13 11.69 11.69 13 8 9.31 4.31 13 3 11.69 6.69 8 3 4.31 4.31 3 8 6.69 11.68 3Z"></path></svg>
                </button>
                    </div>
                </template>
                <template id="toast-icon-caution">
                    <icon class="text-color-icon-caution toast__icon w-3 h-3 shrink-0 mr-2"
                        data-delayed-url="https://static.licdn.com/aero-v1/sc/h/bk9xca6x9l1fga1tbzame3i3l"></icon>
                </template>
                <template id="toast-icon-error">
                    <icon class="text-color-icon-negative toast__icon w-3 h-3 shrink-0 mr-2"
                        data-delayed-url="https://static.licdn.com/aero-v1/sc/h/8c0098stai8lcqypn95r47dew"></icon>
                </template>
                <template id="toast-icon-gdpr">
                    <icon class="text-color-icon-neutral toast__icon w-3 h-3 shrink-0 mr-2"
                        data-delayed-url="https://static.licdn.com/aero-v1/sc/h/a9phzx7id2abubo45lgookfd"></icon>
                </template>
                <template id="toast-icon-notify">
                    <icon class="text-color-icon-neutral toast__icon w-3 h-3 shrink-0 mr-2"
                        data-delayed-url="https://static.licdn.com/aero-v1/sc/h/4xg53nt8deu1y7tb1t3km8tfh"></icon>
                </template>
                <template id="toast-icon-success">
                    <icon class="text-color-icon-positive toast__icon w-3 h-3 shrink-0 mr-2"
                        data-delayed-url="https://static.licdn.com/aero-v1/sc/h/9zhm3eh2dq7vh2muo8xnfikxh"></icon>
                </template>
                <template id="toast-cta">
                    <a class="toast__cta cta-link font-medium ml-0.5 text-sm text-inherit inline" target="_blank"></a>
                </template>
            </div>
        
        
            <section id="json-refs">
                <code id="requestSubdomain" style="display: none"><!--"us"--></code>
                <code id="pageKey" style="display: none"><!--"d_jobs_guest_details"--></code>
            </section>
        
        
        
            <script src="https://static.licdn.com/aero-v1/sc/h/63v8bmda993woks6mpwwd8ly3" async></script>
            <!---->
            <script src="https://static.licdn.com/aero-v1/sc/h/899k6vjivrhd04nhe0d9mdy1o" async defer></script>
        
        
            <!---->
            <!---->
        </body>
        
        </form></html>`

        
        const $ = cheerio.load(html2);

        const jobTitle = $(".top-card-layout__title").text().trim()
        const companyName = $(".topcard__org-name-link").text().trim()
        const companyURLFull = $(".topcard__org-name-link").attr("href");
        const companyURL = companyURLFull.split("?")[0];
        const description = $(".show-more-less-html__markup").html()
            .replace(/\s+/g, ' ')            // replace whitespace
            // .replace(/<br\s*\/?>/gi, '\n')   // replace <br> with newline            
            // .replace(/<[^>]+>/g, '')         // strip remaining tags
            .trim();
        
        const result = {
            jobTitle,
            jobURL,
            companyName,
            companyURL,
            description,
            status: 200
        }

        console.log(result)
        return result
    } 
    catch (error) {
        console.error(error)        
    }
}

// linkedInExtract("test1234")
// linkedInExtract("https://www.linkedin.com/jobs/view/4304443390/")

app.get('/import', async (req, res) => {
    const { url } = req.query;

    // setTimeout(() => res.send({       
    //     jobTitle: 'Web Developer',
    //     jobURL: url,
    //     companyName: 'DataAnnotation',
    //     companyURL: 'https://www.linkedin.com/company/dataannotationtech',
    //     description: 'We are looking for a Web Developer to join our team to train AI models. You will measure the progress of these AI chatbots, evaluate their logic, and solve problems to improve the quality of each model.<br><br>To apply to this role, you will need to be proficient in either Python and/or JavaScript. Your role will require proficiency in at least one programming language (JavaScript, Python, C#, C++, HTML, SQL, or Swift) in order to solve coding problems (think LeetCode, HackerRank, etc). For each coding problem, you must be able to explain how your solution solves the problem.<br><br><strong>Benefits<br><br></strong> <ul> <li>This is a full-time or part-time REMOTE position</li> <li>You’ll be able to choose which projects you want to work on</li> <li>You can work on your own schedule</li> <li>Projects are paid hourly starting at $40+ USD per hour, with bonuses on high-quality and high-volume work<br><br></li> </ul><strong>Responsibilities<br><br></strong> <ul> <li>Give AI chatbots coding challenges and evaluate their outputs</li> <li>Evaluate the quality produced by AI models for correctness and performance<br><br></li> </ul><strong>Qualifications<br><br></strong> <ul> <li>Fluency in English (native or bilingual level)</li> <li>Detail-oriented</li> <li>Experience with algorithms, data structures, and debugging workflows </li> <li>A current, in progress, or completed Bachelor’s degree is preferred but not required<br><br></li> </ul><strong>Notes<br><br></strong>Payment is made via PayPal. We will never ask for any money from you. PayPal will handle any currency conversions from USD. Only applicants in the United States will be considered for this role. This is an independent contract position.<br><br>#coder'
    // }), 2000)


    // CHECK LINK TO MAKE SURE ITS LINKEDIN LINK
    const result = await linkedInExtract(url)

    if (result.status === 200) {
        setTimeout(() => {
            res.set('Content-Type', 'application/json')
            res.status(200).send(result)
        }, 2000)
    } else {
        res.status(result.status).json({ message: result.message })
    }
    
})

app.get('/applications', async (req, res) => {
    const result = [{
        "title": "Software Engineer",
        "desc": "GOOGLE SE",
        "url": "www.google.com/jobs",
        "board": "LinkedIn",
        "company": "Google",
        "companyURL": "www.google.com",
        "status": "applied",
        "date": "2026-03-14"
    }, {
        "title": "Data Engineer",
        "desc": "ORACLE DE",
        "url": "www.oracle.com/jobs",
        "board": "LinkedIn",
        "company": "Oracle",
        "companyURL": "www.oracle.com",
        "status": "rejected",
        "date": "2026-03-08"
    }, {
        "title": "QA Tester",
        "desc": "Meta QA",
        "url": "www.meta.com/jobs",
        "board": "LinkedIn",
        "company": "Meta",
        "companyURL": "www.meta.com",
        "status": "offered",
        "date": "2026-01-20"
    }, {
        "title": "Staff Engineer",
        "desc": "Apple SE",
        "url": "www.apple.com/jobs",
        "board": "LinkedIn",
        "company": "Apple",
        "companyURL": "www.apple.com",
        "status": "accepted",
        "date": "2025-12-04"
    }]

    setTimeout(() => {
        // res.set('Content-Type', 'application/json')
        res.status(200).send(result)
    }, 1500)
})

app.post("/signup", async (req, res) => {
    const { email, password } = req.body;
  
    if (!email || !password) {
        return res.status(400).json({ message: "Missing fields!"})
    }
    
    try {
        const user = await auth.createUser({
            email,
            password
        });
    
        await db.collection("users").doc(user.uid).set({
            email,
            createdAt: admin.firestore.Timestamp.now(),
            uid: user.uid
        });
    
        return res.status(200).json({
            message: "Account created successfully."
        });
    
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
});

app.post("/login", async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "Missing fields" });
    }

    try {
        const response = await axios.post(
            `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${process.env.FIREBASE_APIKEY}`,
        {
            email,
            password,
            returnSecureToken: true
        }
        );

        const { idToken, localId: uid } = response.data;

        const userDoc = await db.collection("users").doc(uid).get();
        // const profile = userDoc.data() || {};

        return res.status(200).json({
            message: "Login successful",
            idToken,
            // uid, don't send uid for security
            // profile
        });

    } catch (error) {
        const errorMessage = error.response?.data?.error?.message || error.message;
        return res.status(400).json({ message: errorMessage });
    }
});

app.post("/jobs", async (req, res) => {
    try {
        const idToken = req.headers.authorization?.split(" ")[1];
        const decoded = await auth.verifyIdToken(idToken);
        const uid = decoded.uid;
    
        const {
            jobBoard,     
            jobURL,
            title,
            company,
            companyURL,
            description,
            date,
            status 
        } = req.body;
    
        if (!title || !company || !date) {
            return res.status(400).json({ message: "Missing fields!" });
        }
        
        await db.collection("jobs").add({
            uid,
            jobBoard,     
            jobURL,
            title,
            company,
            companyURL,
            description,
            date,
            timestamp: admin.firestore.Timestamp.now(),
            status            
        });

        return res.status(200).json({
            message: "Job added successfully."
        });

    } catch (error) {
        const errorMessage = error.response?.data?.error?.message || error.message;
        return res.status(400).json({ message: errorMessage });
    }
});

app.get("/jobs", async (req, res) => {
    try {
        const idToken = req.headers.authorization?.split(" ")[1];
        const decoded = await auth.verifyIdToken(idToken);
        const uid = decoded.uid;

        const snapshot = await db
        .collection("jobs")
        .where("uid", "==", uid)
        .orderBy("date", "desc")
        .orderBy("timestamp", "desc")
        .get();

        const jobs = snapshot.docs.map(doc => (
            { id: doc.id, ...doc.data() }
        ));

        return res.status(200).json({
            message: "Jobs obtained successfully.",
            jobs
        });

    } catch (error) {
        const errorMessage = error.response?.data?.error?.message || error.message;
        return res.status(401).json({ message: errorMessage });
    }
})

app.put("/jobs/:id", async (req, res) => {
    try {
        const idToken = req.headers.authorization?.split(" ")[1];
        const decoded = await auth.verifyIdToken(idToken);
        const uid = decoded.uid;

        const jobId = req.params.id;
        const updates = req.body;

        const docRef = db.collection("jobs").doc(jobId);
        const doc = await docRef.get();

        if (!doc.exists) {
        return res.status(404).json({ message: "Job not found." });
        }

        if (doc.data().uid !== uid) {
        return res.status(403).json({ message: "Not allowed to update this job." });
        }

        await docRef.update(updates);
        return res.status(200).json({ message: "Job updated successfully." });

    } catch (error) {
        return res.status(401).json({ message: error.message });
    }
})

app.delete("/jobs/:id", async (req, res) => {
    try {
        const idToken = req.headers.authorization?.split(" ")[1];
        const decoded = await auth.verifyIdToken(idToken);
        const uid = decoded.uid;
    
        const jobId = req.params.id;
    
        const doc = await db.collection("jobs").doc(jobId).get();
  
        if (!doc.exists || doc.data().uid !== uid) {
            return res.status(403).json({ message: "Not allowed." });
        }
  
        await db.collection("jobs").doc(jobId).delete();
  
        return res.status(200).json({ message: "Job deleted successfully." });
  
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
});

app.post("/boards", async (req, res) => {
    try {
        const idToken = req.headers.authorization?.split(" ")[1];
        const decoded = await auth.verifyIdToken(idToken);
        const uid = decoded.uid;
    
        const {
            company,
            url
        } = req.body;
    
        if (!company || !url) {
            return res.status(400).json({ message: "Missing fields!" });
        }
        
        await db.collection("boards").add({
            uid,
            company,
            url,
            isFavorite: false,
            timestamp: admin.firestore.Timestamp.now(),           
        });

        return res.status(200).json({
            message: "Board added successfully."
        });

    } catch (error) {
        const errorMessage = error.response?.data?.error?.message || error.message;
        return res.status(400).json({ message: errorMessage });
    }
});
  
app.get("/boards", async (req, res) => {
    try {
        const idToken = req.headers.authorization?.split(" ")[1];
        const decoded = await auth.verifyIdToken(idToken);
        const uid = decoded.uid;

        const snapshot = await db
        .collection("boards")
        .where("uid", "==", uid)
        .orderBy("isFavorite", "desc")
        .orderBy("company", "asc")
        .get();

        const boards = snapshot.docs.map(doc => (
            { id: doc.id, ...doc.data() }
        ));

        return res.status(200).json({
            message: "Boards obtained successfully.",
            boards
        });

    } catch (error) {
        const errorMessage = error.response?.data?.error?.message || error.message;
        return res.status(401).json({ message: errorMessage });
    }
})

app.put("/boards/:id", async (req, res) => {
    try {
        const idToken = req.headers.authorization?.split(" ")[1];
        const decoded = await auth.verifyIdToken(idToken);
        const uid = decoded.uid;

        const boardId = req.params.id;
        const updates = req.body;

        const docRef = db.collection("boards").doc(boardId);
        const doc = await docRef.get();

        if (!doc.exists) {
        return res.status(404).json({ message: "Board not found." });
        }

        if (doc.data().uid !== uid) {
        return res.status(403).json({ message: "Not allowed to update this board." });
        }

        await docRef.update(updates);
        return res.status(200).json({ message: "Board updated successfully." });

    } catch (error) {
        return res.status(401).json({ message: error.message });
    }
})

app.delete("/boards/:id", async (req, res) => {
    try {
        const idToken = req.headers.authorization?.split(" ")[1];
        const decoded = await auth.verifyIdToken(idToken);
        const uid = decoded.uid;
    
        const boardId = req.params.id;
    
        const doc = await db.collection("boards").doc(boardId).get();
  
        if (!doc.exists || doc.data().uid !== uid) {
            return res.status(403).json({ message: "Not allowed." });
        }
  
        await db.collection("boards").doc(boardId).delete();
  
        return res.status(200).json({ message: "Board deleted successfully." });
  
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
});

app.listen(PORT, () => {console.log(`Server started on port ${PORT}`)})

// EXAMPLE OUTPUT
// {
//     jobTitle: 'Web Developer',
//     jobURL: 'test123',
//     companyName: 'DataAnnotation',
//     companyURL: 'https://www.linkedin.com/company/dataannotationtech',
//     description: 'We are looking for a Web Developer to join our team to train AI models. You will measure the progress of these AI chatbots, evaluate their logic, and solve 
//   problems to improve the quality of each model.<br><br>To apply to this role, you will need to be proficient in either Python and/or JavaScript. Your role will require proficiency in at least one programming language (JavaScript, Python, C#, C++, HTML, SQL, or Swift) in order to solve coding problems (think LeetCode, HackerRank, etc). For each coding problem, you must be able to explain how your solution solves the problem.<br><br><strong>Benefits<br><br></strong> <ul> <li>This is a full-time or part-time REMOTE position</li> <li>You’ll be able to choose which projects you want to work on</li> <li>You can work on your own schedule</li> <li>Projects are paid hourly starting at $40+ USD per hour, with bonuses on high-quality and high-volume work<br><br></li> </ul><strong>Responsibilities<br><br></strong> <ul> <li>Give AI chatbots coding challenges and evaluate their outputs</li> <li>Evaluate the quality produced by AI models for correctness and performance<br><br></li> </ul><strong>Qualifications<br><br></strong> <ul> <li>Fluency in English (native or bilingual level)</li> <li>Detail-oriented</li> <li>Experience with algorithms, data structures, and debugging workflows </li> <li>A current, in progress, or completed Bachelor’s degree is preferred but not required<br><br></li> </ul><strong>Notes<br><br></strong>Payment is made via PayPal. We will never ask for any money from you. PayPal will handle any currency conversions from USD. Only applicants in the United States will be considered for this role. This is an independent contract position.<br><br>#coder'
// }