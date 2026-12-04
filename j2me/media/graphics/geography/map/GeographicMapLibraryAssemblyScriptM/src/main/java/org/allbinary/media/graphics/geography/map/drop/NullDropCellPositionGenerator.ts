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
    @lazy static jv_instance: NullDropCellPositionGenerator | null = null;
    @lazy static js_instance: bool = false;
    static get instance(): NullDropCellPositionGenerator | null {
        if (!NullDropCellPositionGenerator.js_instance) {
            NullDropCellPositionGenerator.js_instance = true;
            NullDropCellPositionGenerator.jv_instance = new NullDropCellPositionGenerator().jinit_NullDropCellPositionGenerator_0();
        }
        return NullDropCellPositionGenerator.jv_instance;
    }
    static set instance(value: NullDropCellPositionGenerator | null) {
        NullDropCellPositionGenerator.js_instance = true;
        NullDropCellPositionGenerator.jv_instance = value;
    }

    jinit_NullDropCellPositionGenerator_0(): NullDropCellPositionGenerator {
        super.jinit_BaseDropCellPositionGenerator_0();
        return this;
    }
    

    static getInstance(): NullDropCellPositionGenerator | null {
        return NullDropCellPositionGenerator.instance;
    }
}

