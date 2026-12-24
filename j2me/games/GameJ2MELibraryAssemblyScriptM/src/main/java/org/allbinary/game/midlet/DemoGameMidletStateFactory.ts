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
// package org.allbinary.game.midlet

@global export class DemoGameMidletStateFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.game.midlet.DemoGameMidletStateFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (DemoGameMidletStateFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); DemoGameMidletStateFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        DemoGameMidletStateFactory.jclinitDone = true;
        DemoGameMidletStateFactory.jclinit_STATE(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_STATE: DemoGameMidletStateFactory | null = null;
    static get STATE(): DemoGameMidletStateFactory | null {
        DemoGameMidletStateFactory.jclinit();
        return DemoGameMidletStateFactory.jv_STATE;
    }
    static set STATE(value: DemoGameMidletStateFactory | null) {
        DemoGameMidletStateFactory.jclinit();
        DemoGameMidletStateFactory.jv_STATE = value;
    }
    static jclinit_STATE(): void {
        DemoGameMidletStateFactory.jv_STATE = new DemoGameMidletStateFactory().jinit_DemoGameMidletStateFactory_0();
    }
    NONE: DemoGameMidletState | null = null;
    START_DEMO: DemoGameMidletState | null = null;
    START_GAME: DemoGameMidletState | null = null;
    START_INPUT_MAPPING: DemoGameMidletState | null = null;

    jfields_DemoGameMidletStateFactory(): void {
    this.NONE = new DemoGameMidletState().jinit_DemoGameMidletState_0();
    this.START_DEMO = new DemoGameMidletState().jinit_DemoGameMidletState_0();
    this.START_GAME = new DemoGameMidletState().jinit_DemoGameMidletState_0();
    this.START_INPUT_MAPPING = new DemoGameMidletState().jinit_DemoGameMidletState_0();
    }
    

    jinit_DemoGameMidletStateFactory_0(): DemoGameMidletStateFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_DemoGameMidletStateFactory();
        return this;
    }
    

    static getInstance(): DemoGameMidletStateFactory | null {
        return DemoGameMidletStateFactory.STATE;
    }
}

