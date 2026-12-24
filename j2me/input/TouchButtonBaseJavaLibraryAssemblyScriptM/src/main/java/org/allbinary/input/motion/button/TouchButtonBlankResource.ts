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

@global export class TouchButtonBlankResource extends TouchButtonResource {

    jclassName(): string {
        return "org.allbinary.input.motion.button.TouchButtonBlankResource";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (TouchButtonBlankResource.jclinitDone) return;
        const jsaved = JThrowable.take(); TouchButtonBlankResource.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        TouchButtonBlankResource.jclinitDone = true;
        TouchButtonBlankResource.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: TouchButtonResource | null = null;
    static get instance(): TouchButtonResource | null {
        TouchButtonBlankResource.jclinit();
        return TouchButtonBlankResource.jv_instance;
    }
    static set instance(value: TouchButtonResource | null) {
        TouchButtonBlankResource.jclinit();
        TouchButtonBlankResource.jv_instance = value;
    }
    static jclinit_instance(): void {
        TouchButtonBlankResource.jv_instance = new TouchButtonBlankResource().jinit_TouchButtonBlankResource_0();
    }
    

    static getInstance(): TouchButtonResource | null {
        return TouchButtonBlankResource.instance;
    }
    

    jinit_TouchButtonBlankResource_0(): TouchButtonBlankResource {
        if (JThrowable.pending !== null) return this;
        super.jinit_TouchButtonResource_2("/touch_button_64_by_64.png", "/touch_button_hint_64_by_64.png");
        return this;
    }
}

