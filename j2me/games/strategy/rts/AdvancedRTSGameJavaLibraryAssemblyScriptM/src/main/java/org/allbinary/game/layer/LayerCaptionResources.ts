/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2002 AllBinary 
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
// package org.allbinary.game.layer

@global export class LayerCaptionResources extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.LayerCaptionResources";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LayerCaptionResources.jclinitDone) return;
        const jsaved = JThrowable.take(); LayerCaptionResources.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LayerCaptionResources.jclinitDone = true;
        LayerCaptionResources.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: LayerCaptionResources | null = null;
    static get instance(): LayerCaptionResources | null {
        LayerCaptionResources.jclinit();
        return LayerCaptionResources.jv_instance;
    }
    static set instance(value: LayerCaptionResources | null) {
        LayerCaptionResources.jclinit();
        LayerCaptionResources.jv_instance = value;
    }
    static jclinit_instance(): void {
        LayerCaptionResources.jv_instance = new LayerCaptionResources().jinit_LayerCaptionResources_0();
    }
    RESOURCE: string | null = null;

    jfields_LayerCaptionResources(): void {
    this.RESOURCE = "/unit_message_bubbled_box.png";
    }
    

    static getInstance(): LayerCaptionResources | null {
        return LayerCaptionResources.instance;
    }
    

    jinit_LayerCaptionResources_0(): LayerCaptionResources {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_LayerCaptionResources();
        return this;
    }
}

