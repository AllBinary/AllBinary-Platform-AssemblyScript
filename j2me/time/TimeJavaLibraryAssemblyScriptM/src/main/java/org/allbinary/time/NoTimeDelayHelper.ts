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

@global export class NoTimeDelayHelper extends TimeDelayHelper {

    jclassName(): string {
        return "org.allbinary.time.NoTimeDelayHelper";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NoTimeDelayHelper.jclinitDone) return;
        const jsaved = JThrowable.take(); NoTimeDelayHelper.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NoTimeDelayHelper.jclinitDone = true;
        NoTimeDelayHelper.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: NoTimeDelayHelper | null = null;
    static get SINGLETON(): NoTimeDelayHelper | null {
        NoTimeDelayHelper.jclinit();
        return NoTimeDelayHelper.jv_SINGLETON;
    }
    static set SINGLETON(value: NoTimeDelayHelper | null) {
        NoTimeDelayHelper.jclinit();
        NoTimeDelayHelper.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        NoTimeDelayHelper.jv_SINGLETON = new NoTimeDelayHelper().jinit_NoTimeDelayHelper_0();
    }
    

    jinit_NoTimeDelayHelper_0(): NoTimeDelayHelper {
        if (JThrowable.pending !== null) return this;
        super.jinit_TimeDelayHelper_1(0);
        return this;
    }
    

    isTimeTNT(): bool {
        return true;
    }
    

    isTimeSinceTNT(delay: i32): bool {
        return true;
    }
    

    isTime(currentTime: i64): bool {
        return true;
    }
    

    isTimeSince(delay: i32, currentTime: i64): bool {
        return true;
    }
}

