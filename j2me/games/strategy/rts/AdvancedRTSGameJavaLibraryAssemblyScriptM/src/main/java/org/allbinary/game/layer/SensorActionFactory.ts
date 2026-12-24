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
// package org.allbinary.game.layer

@global export class SensorActionFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.SensorActionFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (SensorActionFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); SensorActionFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        SensorActionFactory.jclinitDone = true;
        SensorActionFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: SensorActionFactory | null = null;
    static get instance(): SensorActionFactory | null {
        SensorActionFactory.jclinit();
        return SensorActionFactory.jv_instance;
    }
    static set instance(value: SensorActionFactory | null) {
        SensorActionFactory.jclinit();
        SensorActionFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        SensorActionFactory.jv_instance = new SensorActionFactory().jinit_SensorActionFactory_0();
    }
    ATTACK: SensorAction | null = null;
    EVADE: SensorAction | null = null;

    jfields_SensorActionFactory(): void {
    this.ATTACK = new SensorAction().jinit_SensorAction_1("Attack");
    this.EVADE = new SensorAction().jinit_SensorAction_1("Evade");
    }
    

    static getInstance(): SensorActionFactory | null {
        return SensorActionFactory.instance;
    }
    

    jinit_SensorActionFactory_0(): SensorActionFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_SensorActionFactory();
        return this;
    }
}

