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

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (TouchButtonDowngradeResource.jclinitDone) return;
        const jsaved = JThrowable.take(); TouchButtonDowngradeResource.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        TouchButtonDowngradeResource.jclinitDone = true;
        TouchButtonDowngradeResource.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: TouchButtonResource | null = null;
    static get instance(): TouchButtonResource | null {
        TouchButtonDowngradeResource.jclinit();
        return TouchButtonDowngradeResource.jv_instance;
    }
    static set instance(value: TouchButtonResource | null) {
        TouchButtonDowngradeResource.jclinit();
        TouchButtonDowngradeResource.jv_instance = value;
    }
    static jclinit_instance(): void {
        TouchButtonDowngradeResource.jv_instance = new TouchButtonDowngradeResource().jinit_TouchButtonDowngradeResource_0();
    }
    

    static getInstance(): TouchButtonResource | null {
        return TouchButtonDowngradeResource.instance;
    }
    

    jinit_TouchButtonDowngradeResource_0(): TouchButtonDowngradeResource {
        if (JThrowable.pending !== null) return this;
        super.jinit_TouchButtonResource_2("/touch_button_downgrade_64_by_64.png", "/touch_button_downgrade_hint_64_by_64.png");
        return this;
    }
}

