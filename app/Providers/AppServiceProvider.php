<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\View;
use App\Http\ViewComposers\MenuViewComposer;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // Register the 'Helper' alias for views
        if (class_exists(\App\Helpers\Helper::class)) {
            class_alias(\App\Helpers\Helper::class, 'Helper');
        }

        // Share menu data with all views
        View::composer('*', MenuViewComposer::class);
    }
}
