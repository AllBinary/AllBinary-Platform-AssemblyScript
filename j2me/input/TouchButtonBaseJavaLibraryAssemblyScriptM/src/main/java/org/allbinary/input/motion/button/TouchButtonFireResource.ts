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

@global export class TouchButtonFireResource extends TouchButtonResource {

    jclassName(): string {
        return "org.allbinary.input.motion.button.TouchButtonFireResource";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (TouchButtonFireResource.jclinitDone) return;
        const jsaved = JThrowable.take(); TouchButtonFireResource.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        TouchButtonFireResource.jclinitDone = true;
        TouchButtonFireResource.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: TouchButtonResource | null = null;
    static get instance(): TouchButtonResource | null {
        TouchButtonFireResource.jclinit();
        return TouchButtonFireResource.jv_instance;
    }
    static set instance(value: TouchButtonResource | null) {
        TouchButtonFireResource.jclinit();
        TouchButtonFireResource.jv_instance = value;
    }
    static jclinit_instance(): void {
        TouchButtonFireResource.jv_instance = new TouchButtonFireResource().jinit_TouchButtonFireResource_0();
    }
    

    static getInstance(): TouchButtonResource | null {
        return TouchButtonFireResource.instance;
    }
    

    jinit_TouchButtonFireResource_0(): TouchButtonFireResource {
        if (JThrowable.pending !== null) return this;
        super.jinit_TouchButtonResource_2("/touch_button_fire_64_by_64.png", "/touch_button_fire_hint_64_by_64.png");
        return this;
    }
}

