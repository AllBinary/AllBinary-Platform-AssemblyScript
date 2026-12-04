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
    @lazy static jv_instance: LayerCaptionResources | null = null;
    @lazy static js_instance: bool = false;
    static get instance(): LayerCaptionResources | null {
        if (!LayerCaptionResources.js_instance) {
            LayerCaptionResources.js_instance = true;
            LayerCaptionResources.jv_instance = new LayerCaptionResources().jinit_LayerCaptionResources_0();
        }
        return LayerCaptionResources.jv_instance;
    }
    static set instance(value: LayerCaptionResources | null) {
        LayerCaptionResources.js_instance = true;
        LayerCaptionResources.jv_instance = value;
    }
    RESOURCE: string | null = null;

    jfields_LayerCaptionResources(): void {
    this.RESOURCE = "/unit_message_bubbled_box.png";
    }
    

    static getInstance(): LayerCaptionResources | null {
        return LayerCaptionResources.instance;
    }
    

    jinit_LayerCaptionResources_0(): LayerCaptionResources {
        super.jinit_JObject_0();
        this.jfields_LayerCaptionResources();
        return this;
    }
}

