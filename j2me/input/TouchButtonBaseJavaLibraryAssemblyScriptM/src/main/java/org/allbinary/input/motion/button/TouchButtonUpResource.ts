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

@global export class TouchButtonUpResource extends TouchButtonResource {

    jclassName(): string {
        return "org.allbinary.input.motion.button.TouchButtonUpResource";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (TouchButtonUpResource.jclinitDone) return;
        const jsaved = JThrowable.take(); TouchButtonUpResource.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        TouchButtonUpResource.jclinitDone = true;
        TouchButtonUpResource.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: TouchButtonResource | null = null;
    static get instance(): TouchButtonResource | null {
        TouchButtonUpResource.jclinit();
        return TouchButtonUpResource.jv_instance;
    }
    static set instance(value: TouchButtonResource | null) {
        TouchButtonUpResource.jclinit();
        TouchButtonUpResource.jv_instance = value;
    }
    static jclinit_instance(): void {
        TouchButtonUpResource.jv_instance = new TouchButtonUpResource().jinit_TouchButtonUpResource_0();
    }
    

    static getInstance(): TouchButtonResource | null {
        return TouchButtonUpResource.instance;
    }
    

    jinit_TouchButtonUpResource_0(): TouchButtonUpResource {
        if (JThrowable.pending !== null) return this;
        super.jinit_TouchButtonResource_2("/touch_button_up_arrow_64_by_64.png", "/touch_button_up_arrow_hint_64_by_64.png");
        return this;
    }
}

