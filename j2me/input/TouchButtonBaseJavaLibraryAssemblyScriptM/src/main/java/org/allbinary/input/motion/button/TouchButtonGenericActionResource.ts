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

@global export class TouchButtonGenericActionResource extends TouchButtonResource {

    jclassName(): string {
        return "org.allbinary.input.motion.button.TouchButtonGenericActionResource";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (TouchButtonGenericActionResource.jclinitDone) return;
        const jsaved = JThrowable.take(); TouchButtonGenericActionResource.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        TouchButtonGenericActionResource.jclinitDone = true;
        TouchButtonGenericActionResource.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: TouchButtonResource | null = null;
    static get instance(): TouchButtonResource | null {
        TouchButtonGenericActionResource.jclinit();
        return TouchButtonGenericActionResource.jv_instance;
    }
    static set instance(value: TouchButtonResource | null) {
        TouchButtonGenericActionResource.jclinit();
        TouchButtonGenericActionResource.jv_instance = value;
    }
    static jclinit_instance(): void {
        TouchButtonGenericActionResource.jv_instance = new TouchButtonGenericActionResource().jinit_TouchButtonGenericActionResource_0();
    }
    

    static getInstance(): TouchButtonResource | null {
        return TouchButtonGenericActionResource.instance;
    }
    

    jinit_TouchButtonGenericActionResource_0(): TouchButtonGenericActionResource {
        if (JThrowable.pending !== null) return this;
        super.jinit_TouchButtonResource_2("/touch_button_generic_action_64_by_64.png", "/touch_button_generic_action_hint_64_by_64.png");
        return this;
    }
}

