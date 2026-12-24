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
// package org.allbinary.logic.system.security.licensing

@global export class LockedUtil extends JObject implements LockedUtilInterface {

    jclassName(): string {
        return "org.allbinary.logic.system.security.licensing.LockedUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LockedUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); LockedUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LockedUtil.jclinitDone = true;
        LockedUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: LockedUtil | null = null;
    static get instance(): LockedUtil | null {
        LockedUtil.jclinit();
        return LockedUtil.jv_instance;
    }
    static set instance(value: LockedUtil | null) {
        LockedUtil.jclinit();
        LockedUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        LockedUtil.jv_instance = new LockedUtil().jinit_LockedUtil_0();
    }

    jinit_LockedUtil_0(): LockedUtil {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): LockedUtil | null {
        return LockedUtil.instance;
    }
    

    isLocked(): bool {
        return false;
    }
    

    isLockedFeature(lockableFeatrue: LockableFeature | null): bool {
        return false;
    }
}

