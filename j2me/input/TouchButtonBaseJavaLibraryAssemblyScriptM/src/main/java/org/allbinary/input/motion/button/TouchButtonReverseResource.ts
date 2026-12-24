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

@global export class TouchButtonReverseResource extends TouchButtonResource {

    jclassName(): string {
        return "org.allbinary.input.motion.button.TouchButtonReverseResource";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (TouchButtonReverseResource.jclinitDone) return;
        const jsaved = JThrowable.take(); TouchButtonReverseResource.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        TouchButtonReverseResource.jclinitDone = true;
        TouchButtonReverseResource.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: TouchButtonResource | null = null;
    static get instance(): TouchButtonResource | null {
        TouchButtonReverseResource.jclinit();
        return TouchButtonReverseResource.jv_instance;
    }
    static set instance(value: TouchButtonResource | null) {
        TouchButtonReverseResource.jclinit();
        TouchButtonReverseResource.jv_instance = value;
    }
    static jclinit_instance(): void {
        TouchButtonReverseResource.jv_instance = new TouchButtonReverseResource().jinit_TouchButtonReverseResource_0();
    }
    

    static getInstance(): TouchButtonResource | null {
        return TouchButtonReverseResource.instance;
    }
    

    jinit_TouchButtonReverseResource_0(): TouchButtonReverseResource {
        if (JThrowable.pending !== null) return this;
        super.jinit_TouchButtonResource_2("/touch_button_reverse_64_by_64.png", "/touch_button_reverse_hint_64_by_64.png");
        return this;
    }
}

