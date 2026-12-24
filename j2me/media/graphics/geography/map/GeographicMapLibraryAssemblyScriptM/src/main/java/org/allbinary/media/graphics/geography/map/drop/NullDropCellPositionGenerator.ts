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
// package org.allbinary.media.graphics.geography.map.drop

@global export class NullDropCellPositionGenerator extends BaseDropCellPositionGenerator {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.drop.NullDropCellPositionGenerator";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullDropCellPositionGenerator.jclinitDone) return;
        const jsaved = JThrowable.take(); NullDropCellPositionGenerator.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullDropCellPositionGenerator.jclinitDone = true;
        NullDropCellPositionGenerator.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: NullDropCellPositionGenerator | null = null;
    static get instance(): NullDropCellPositionGenerator | null {
        NullDropCellPositionGenerator.jclinit();
        return NullDropCellPositionGenerator.jv_instance;
    }
    static set instance(value: NullDropCellPositionGenerator | null) {
        NullDropCellPositionGenerator.jclinit();
        NullDropCellPositionGenerator.jv_instance = value;
    }
    static jclinit_instance(): void {
        NullDropCellPositionGenerator.jv_instance = new NullDropCellPositionGenerator().jinit_NullDropCellPositionGenerator_0();
    }

    jinit_NullDropCellPositionGenerator_0(): NullDropCellPositionGenerator {
        super.jinit_BaseDropCellPositionGenerator_0();
        return this;
    }
    

    static getInstance(): NullDropCellPositionGenerator | null {
        return NullDropCellPositionGenerator.instance;
    }
}

