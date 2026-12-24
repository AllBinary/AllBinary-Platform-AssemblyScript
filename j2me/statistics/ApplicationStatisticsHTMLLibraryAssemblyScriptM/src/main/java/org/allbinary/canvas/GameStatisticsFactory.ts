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
// package org.allbinary.canvas
// import org.allbinary.logic.string.StringMaker

//ActualPlatform
@global export class GameStatisticsFactory extends BaseGameStatistics {

    jclassName(): string {
        return "org.allbinary.canvas.GameStatisticsFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GameStatisticsFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); GameStatisticsFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GameStatisticsFactory.jclinitDone = true;
        GameStatisticsFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: GameStatisticsFactory | null = null;
    static get instance(): GameStatisticsFactory | null {
        GameStatisticsFactory.jclinit();
        return GameStatisticsFactory.jv_instance;
    }
    static set instance(value: GameStatisticsFactory | null) {
        GameStatisticsFactory.jclinit();
        GameStatisticsFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        GameStatisticsFactory.jv_instance = new GameStatisticsFactory().jinit_GameStatisticsFactory_0();
    }
    stringBuffer: StringMaker | null = null;

    jfields_GameStatisticsFactory(): void {
    this.stringBuffer = new StringMaker().jinit_StringMaker_0();
    }

    jinit_GameStatisticsFactory_0(): GameStatisticsFactory {
        super.jinit_BaseGameStatistics_0();
        this.jfields_GameStatisticsFactory();
        return this;
    }
    

    static getInstance(): GameStatisticsFactory | null {
        return GameStatisticsFactory.instance;
    }
    

    add(string: string | null): void {
        if (JThrowable.pending !== null) return;
        if (this.stringBuffer!.length() > 12000) { if (JThrowable.pending !== null) return;
            this.stringBuffer!.delete_(0, this.stringBuffer!.length()); if (JThrowable.pending !== null) return;
            this.stringBuffer!.append("Old Stats Cleared"); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.stringBuffer!.append(string); if (JThrowable.pending !== null) return;
    }
    

    toString(): string | null {
        if (JThrowable.pending !== null) return null;
        return JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(super.toString())).append(JObject.jtoString(this.stringBuffer)));
    }
}

