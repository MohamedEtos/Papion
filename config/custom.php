<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Custom Configuration
    |--------------------------------------------------------------------------
    |
    | This file contains custom configuration settings for the application.
    | These settings control various aspects of the application's layout,
    | theme, and display options.
    |
    */

    'custom' => [
        'mainLayoutType' => 'vertical',
        'theme' => 'light',
        'sidebarCollapsed' => false,
        'navbarColor' => '',
        'horizontalMenuType' => 'floating',
        'verticalMenuNavbarType' => 'floating',
        'footerType' => 'static',
        'bodyClass' => '',
        'pageHeader' => true,
        'contentLayout' => 'default',
        'blankPage' => false,
        'defaultLanguage' => 'en',
        'direction' => env('MIX_CONTENT_DIRECTION', 'ltr'),
    ],
];
