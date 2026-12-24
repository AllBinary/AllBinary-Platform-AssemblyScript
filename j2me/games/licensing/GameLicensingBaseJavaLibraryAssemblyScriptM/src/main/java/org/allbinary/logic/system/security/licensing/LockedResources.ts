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

@global export class LockedResources extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.system.security.licensing.LockedResources";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LockedResources.jclinitDone) return;
        const jsaved = JThrowable.take(); LockedResources.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LockedResources.jclinitDone = true;
        LockedResources.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: LockedResources | null = null;
    static get instance(): LockedResources | null {
        LockedResources.jclinit();
        return LockedResources.jv_instance;
    }
    static set instance(value: LockedResources | null) {
        LockedResources.jclinit();
        LockedResources.jv_instance = value;
    }
    static jclinit_instance(): void {
        LockedResources.jv_instance = new LockedResources().jinit_LockedResources_0();
    }
    LOCKED_DEMO_GAME_FEATURE_RESOURCE: string | null = null;

    jfields_LockedResources(): void {
    this.LOCKED_DEMO_GAME_FEATURE_RESOURCE = "/locked_demo_game_feature_64_by_64.png";
    }

    jinit_LockedResources_0(): LockedResources {
        super.jinit_JObject_0();
        this.jfields_LockedResources();
        return this;
    }
    

    static getInstance(): LockedResources | null {
        return LockedResources.instance;
    }
}

