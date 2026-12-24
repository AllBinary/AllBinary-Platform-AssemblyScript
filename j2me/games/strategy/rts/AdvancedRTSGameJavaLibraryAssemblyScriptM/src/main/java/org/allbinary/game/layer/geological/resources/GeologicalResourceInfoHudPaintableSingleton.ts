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

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GeologicalResourceInfoHudPaintableSingleton.jclinitDone) return;
        const jsaved = JThrowable.take(); GeologicalResourceInfoHudPaintableSingleton.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GeologicalResourceInfoHudPaintableSingleton.jclinitDone = true;
        GeologicalResourceInfoHudPaintableSingleton.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: GeologicalResourceInfoHudPaintable | null = null;
    static get instance(): GeologicalResourceInfoHudPaintable | null {
        GeologicalResourceInfoHudPaintableSingleton.jclinit();
        return GeologicalResourceInfoHudPaintableSingleton.jv_instance;
    }
    static set instance(value: GeologicalResourceInfoHudPaintable | null) {
        GeologicalResourceInfoHudPaintableSingleton.jclinit();
        GeologicalResourceInfoHudPaintableSingleton.jv_instance = value;
    }
    static jclinit_instance(): void {
        GeologicalResourceInfoHudPaintableSingleton.jv_instance = new GeologicalResourceInfoHudPaintable().jinit_GeologicalResourceInfoHudPaintable_0();
    }

    jinit_GeologicalResourceInfoHudPaintableSingleton_0(): GeologicalResourceInfoHudPaintableSingleton {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): GeologicalResourceInfoHudPaintable | null {
        return GeologicalResourceInfoHudPaintableSingleton.instance;
    }
}

