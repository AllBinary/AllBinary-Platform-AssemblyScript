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
// package org.allbinary.game.gd.resource

@global export class GDLazyResources extends JObject {

    jclassName(): string {
        return "org.allbinary.game.gd.resource.GDLazyResources";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GDLazyResources.jclinitDone) return;
        const jsaved = JThrowable.take(); GDLazyResources.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GDLazyResources.jclinitDone = true;
        GDLazyResources.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: GDLazyResources | null = null;
    static get instance(): GDLazyResources | null {
        GDLazyResources.jclinit();
        return GDLazyResources.jv_instance;
    }
    static set instance(value: GDLazyResources | null) {
        GDLazyResources.jclinit();
        GDLazyResources.jv_instance = value;
    }
    static jclinit_instance(): void {
        GDLazyResources.jv_instance = new GDLazyResources().jinit_GDLazyResources_0();
    }
    imageResourceWidthArray: StaticArray<i32> | null = null;
    imageResourceHeightArray: StaticArray<i32> | null = null;
    requiredResourcesBeforeLoadingArray: StaticArray<string | null> | null = null;

    jfields_GDLazyResources(): void {
    this.imageResourceWidthArray = StaticArray.fromArray<i32>([]);
    this.imageResourceHeightArray = StaticArray.fromArray<i32>([]);
    this.requiredResourcesBeforeLoadingArray = StaticArray.fromArray<string | null>([]);
    }

    jinit_GDLazyResources_0(): GDLazyResources {
        super.jinit_JObject_0();
        this.jfields_GDLazyResources();
        return this;
    }
    

    static getInstance(): GDLazyResources | null {
        return GDLazyResources.instance;
    }
}

