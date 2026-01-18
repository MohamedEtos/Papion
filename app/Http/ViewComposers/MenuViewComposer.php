<?php

namespace App\Http\ViewComposers;

use Illuminate\View\View;
use Illuminate\Support\Facades\File;

class MenuViewComposer
{
    /**
     * Bind data to the view.
     *
     * @param  View  $view
     * @return void
     */
    public function compose(View $view)
    {
        $configData = \Helper::applClasses();
        
        // Load vertical menu data
        $verticalMenuPath = resource_path('json/verticalMenu.json');
        $horizontalMenuPath = resource_path('json/horizontalMenu.json');
        
        $menuData = [];
        
        // Load vertical menu (index 0)
        if (File::exists($verticalMenuPath)) {
            $verticalMenuJson = File::get($verticalMenuPath);
            $verticalMenu = json_decode($verticalMenuJson);
            $menuData[0] = $verticalMenu;
        }
        
        // Load horizontal menu (index 1) if needed
        if ($configData['mainLayoutType'] === 'horizontal' && File::exists($horizontalMenuPath)) {
            $horizontalMenuJson = File::get($horizontalMenuPath);
            $horizontalMenu = json_decode($horizontalMenuJson);
            $menuData[1] = $horizontalMenu;
        } else {
            // If horizontal menu doesn't exist, use vertical menu
            if (File::exists($verticalMenuPath)) {
                $horizontalMenuJson = File::get($verticalMenuPath);
                $horizontalMenu = json_decode($horizontalMenuJson);
                $menuData[1] = $horizontalMenu;
            }
        }
        
        $view->with('menuData', $menuData);
    }
}
