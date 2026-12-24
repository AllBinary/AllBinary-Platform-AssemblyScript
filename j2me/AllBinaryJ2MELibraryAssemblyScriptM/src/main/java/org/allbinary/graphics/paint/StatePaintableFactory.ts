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
// package org.allbinary.graphics.paint

@global export class StatePaintableFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.paint.StatePaintableFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (StatePaintableFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); StatePaintableFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        StatePaintableFactory.jclinitDone = true;
        StatePaintableFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: StatePaintable | null = null;
    static get instance(): StatePaintable | null {
        StatePaintableFactory.jclinit();
        return StatePaintableFactory.jv_instance;
    }
    static set instance(value: StatePaintable | null) {
        StatePaintableFactory.jclinit();
        StatePaintableFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        StatePaintableFactory.jv_instance = new StatePaintable().jinit_StatePaintable_0();
    }

    jinit_StatePaintableFactory_0(): StatePaintableFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): StatePaintable | null {
        return StatePaintableFactory.instance;
    }
}

