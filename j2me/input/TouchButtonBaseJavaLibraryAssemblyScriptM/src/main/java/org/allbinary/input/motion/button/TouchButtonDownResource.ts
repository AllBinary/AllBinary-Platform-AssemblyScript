/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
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
// package org.allbinary.input.motion.button

@global export class TouchButtonDownResource extends TouchButtonResource {

    jclassName(): string {
        return "org.allbinary.input.motion.button.TouchButtonDownResource";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (TouchButtonDownResource.jclinitDone) return;
        const jsaved = JThrowable.take(); TouchButtonDownResource.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        TouchButtonDownResource.jclinitDone = true;
        TouchButtonDownResource.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: TouchButtonResource | null = null;
    static get instance(): TouchButtonResource | null {
        TouchButtonDownResource.jclinit();
        return TouchButtonDownResource.jv_instance;
    }
    static set instance(value: TouchButtonResource | null) {
        TouchButtonDownResource.jclinit();
        TouchButtonDownResource.jv_instance = value;
    }
    static jclinit_instance(): void {
        TouchButtonDownResource.jv_instance = new TouchButtonDownResource().jinit_TouchButtonDownResource_0();
    }
    

    static getInstance(): TouchButtonResource | null {
        return TouchButtonDownResource.instance;
    }
    

    jinit_TouchButtonDownResource_0(): TouchButtonDownResource {
        if (JThrowable.pending !== null) return this;
        super.jinit_TouchButtonResource_2("/touch_button_down_arrow_64_by_64.png", "/touch_button_down_arrow_hint_64_by_64.png");
        return this;
    }
}

