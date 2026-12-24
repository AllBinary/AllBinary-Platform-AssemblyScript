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
// package org.allbinary.time

@global export class RendererInitializedStupidTimerFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.time.RendererInitializedStupidTimerFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (RendererInitializedStupidTimerFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); RendererInitializedStupidTimerFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        RendererInitializedStupidTimerFactory.jclinitDone = true;
        RendererInitializedStupidTimerFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: StupidTimer | null = null;
    static get instance(): StupidTimer | null {
        RendererInitializedStupidTimerFactory.jclinit();
        return RendererInitializedStupidTimerFactory.jv_instance;
    }
    static set instance(value: StupidTimer | null) {
        RendererInitializedStupidTimerFactory.jclinit();
        RendererInitializedStupidTimerFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        RendererInitializedStupidTimerFactory.jv_instance = new StupidTimer().jinit_StupidTimer_0();
    }

    jinit_RendererInitializedStupidTimerFactory_0(): RendererInitializedStupidTimerFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): StupidTimer | null {
        return RendererInitializedStupidTimerFactory.instance;
    }
}

