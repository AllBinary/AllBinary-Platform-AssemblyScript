/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2007 AllBinary 
 *  
 * By agreeing to this license you and any business entity you represent are 
 * legally bound to the AllBinary Open License Version 1 legal agreement. 
 *  
 * You may obtain the AllBinary Open License Version 1 legal agreement from 
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository. 
 *  
 * Created By: Travis Berthelot 
 *   
 */
// Generated Code Do Not Modify
// package org.allbinary.game.input.resource
// import org.allbinary.input.motion.button.TouchButtonResource

@global export class TouchButtonUpgradeResource extends TouchButtonResource {

    jclassName(): string {
        return "org.allbinary.game.input.resource.TouchButtonUpgradeResource";
    }
    @lazy static jv_instance: TouchButtonResource | null = null;
    @lazy static js_instance: bool = false;
    static get instance(): TouchButtonResource | null {
        if (!TouchButtonUpgradeResource.js_instance) {
            TouchButtonUpgradeResource.js_instance = true;
            TouchButtonUpgradeResource.jv_instance = new TouchButtonUpgradeResource().jinit_TouchButtonUpgradeResource_0();
        }
        return TouchButtonUpgradeResource.jv_instance;
    }
    static set instance(value: TouchButtonResource | null) {
        TouchButtonUpgradeResource.js_instance = true;
        TouchButtonUpgradeResource.jv_instance = value;
    }
    

    static getInstance(): TouchButtonResource | null {
        return TouchButtonUpgradeResource.instance;
    }
    

    jinit_TouchButtonUpgradeResource_0(): TouchButtonUpgradeResource {
        super.jinit_TouchButtonResource_2("/touch_button_upgrade_64_by_64.png", "/touch_button_upgrade_hint_64_by_64.png");
        return this;
    }
}

