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
// import org.allbinary.input.motion.button.TouchButtonBlankResource
// import org.allbinary.input.motion.button.TouchButtonResource

@global export class TouchButtonDowngradeResource extends TouchButtonResource {

    jclassName(): string {
        return "org.allbinary.game.input.resource.TouchButtonDowngradeResource";
    }
    @lazy static jv_instance: TouchButtonResource | null = null;
    @lazy static js_instance: bool = false;
    static get instance(): TouchButtonResource | null {
        if (!TouchButtonDowngradeResource.js_instance) {
            TouchButtonDowngradeResource.js_instance = true;
            TouchButtonDowngradeResource.jv_instance = new TouchButtonDowngradeResource().jinit_TouchButtonDowngradeResource_0();
        }
        return TouchButtonDowngradeResource.jv_instance;
    }
    static set instance(value: TouchButtonResource | null) {
        TouchButtonDowngradeResource.js_instance = true;
        TouchButtonDowngradeResource.jv_instance = value;
    }
    

    static getInstance(): TouchButtonResource | null {
        return TouchButtonDowngradeResource.instance;
    }
    

    jinit_TouchButtonDowngradeResource_0(): TouchButtonDowngradeResource {
        super.jinit_TouchButtonResource_2("/touch_button_downgrade_64_by_64.png", "/touch_button_downgrade_hint_64_by_64.png");
        return this;
    }
}

