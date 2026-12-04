/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2006 AllBinary 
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
// package org.allbinary.game.layer.geological.resources

@global export class GeologicalResourceInfoHudPaintableSingleton extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.geological.resources.GeologicalResourceInfoHudPaintableSingleton";
    }
    @lazy static jv_instance: GeologicalResourceInfoHudPaintable | null = null;
    @lazy static js_instance: bool = false;
    static get instance(): GeologicalResourceInfoHudPaintable | null {
        if (!GeologicalResourceInfoHudPaintableSingleton.js_instance) {
            GeologicalResourceInfoHudPaintableSingleton.js_instance = true;
            GeologicalResourceInfoHudPaintableSingleton.jv_instance = new GeologicalResourceInfoHudPaintable().jinit_GeologicalResourceInfoHudPaintable_0();
        }
        return GeologicalResourceInfoHudPaintableSingleton.jv_instance;
    }
    static set instance(value: GeologicalResourceInfoHudPaintable | null) {
        GeologicalResourceInfoHudPaintableSingleton.js_instance = true;
        GeologicalResourceInfoHudPaintableSingleton.jv_instance = value;
    }

    jinit_GeologicalResourceInfoHudPaintableSingleton_0(): GeologicalResourceInfoHudPaintableSingleton {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): GeologicalResourceInfoHudPaintable | null {
        return GeologicalResourceInfoHudPaintableSingleton.instance;
    }
}

