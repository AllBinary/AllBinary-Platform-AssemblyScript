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
// package org.allbinary.game.layer.hud
// import org.allbinary.logic.string.StringMaker

@global export class LapInfo extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.hud.LapInfo";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LapInfo.jclinitDone) return;
        const jsaved = JThrowable.take(); LapInfo.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LapInfo.jclinitDone = true;
        LapInfo.jclinit_NULL_LAP_INFO(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_LAP_INFO: LapInfo | null = null;
    static get NULL_LAP_INFO(): LapInfo | null {
        LapInfo.jclinit();
        return LapInfo.jv_NULL_LAP_INFO;
    }
    static set NULL_LAP_INFO(value: LapInfo | null) {
        LapInfo.jclinit();
        LapInfo.jv_NULL_LAP_INFO = value;
    }
    static jclinit_NULL_LAP_INFO(): void {
        LapInfo.jv_NULL_LAP_INFO = new LapInfo().jinit_LapInfo_1(-1);
    }
    numberOfLaps: i32 = 0;
    totalLaps: i32 = 0;

    jfields_LapInfo(): void {
    
    
    }
    

    jinit_LapInfo_1(totalLaps: i32): LapInfo {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_LapInfo();
        this.totalLaps = totalLaps;
        this.numberOfLaps = 1;
        return this;
    }
    

    add(): void {
        if (JThrowable.pending !== null) return;
        this.numberOfLaps++;
    }
    

    getCurrentLap(): i32 {
        return this.numberOfLaps;
    }
    

    getTotalLaps(): i32 {
        return this.totalLaps;
    }
    

    isDone(): bool {
        if (this.numberOfLaps >= this.totalLaps) {
            return true;
        }
        return false;
    }
    

    toString(): string | null {
        if (JThrowable.pending !== null) return null;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return null;
        stringBuffer!.append("isDone: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.appendboolean(this.isDone()); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(" CurrentLap: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.appendint(this.getCurrentLap()); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(" Total Laps: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.appendint(this.getTotalLaps()); if (JThrowable.pending !== null) return null;
        return JObject.jtoString(stringBuffer);
    }
}

