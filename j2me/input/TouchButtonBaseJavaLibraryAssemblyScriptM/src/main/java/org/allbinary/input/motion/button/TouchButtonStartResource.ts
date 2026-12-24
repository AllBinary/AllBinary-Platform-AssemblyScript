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

@global export class TouchButtonStartResource extends TouchButtonResource {

    jclassName(): string {
        return "org.allbinary.input.motion.button.TouchButtonStartResource";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (TouchButtonStartResource.jclinitDone) return;
        const jsaved = JThrowable.take(); TouchButtonStartResource.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        TouchButtonStartResource.jclinitDone = true;
        TouchButtonStartResource.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: TouchButtonResource | null = null;
    static get instance(): TouchButtonResource | null {
        TouchButtonStartResource.jclinit();
        return TouchButtonStartResource.jv_instance;
    }
    static set instance(value: TouchButtonResource | null) {
        TouchButtonStartResource.jclinit();
        TouchButtonStartResource.jv_instance = value;
    }
    static jclinit_instance(): void {
        TouchButtonStartResource.jv_instance = new TouchButtonStartResource().jinit_TouchButtonStartResource_0();
    }
    

    static getInstance(): TouchButtonResource | null {
        return TouchButtonStartResource.instance;
    }
    

    jinit_TouchButtonStartResource_0(): TouchButtonStartResource {
        if (JThrowable.pending !== null) return this;
        super.jinit_TouchButtonResource_2("/touch_button_start_64_by_64.png", "/touch_button_start_hint_64_by_64.png");
        return this;
    }
}

