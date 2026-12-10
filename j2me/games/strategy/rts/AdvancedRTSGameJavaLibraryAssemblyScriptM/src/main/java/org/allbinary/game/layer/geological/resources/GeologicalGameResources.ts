/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2002 AllBinary 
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
// package org.allbinary.game.layer.geological.resources
// import org.allbinary.game.layer.resources.BasicGameResources
// import org.allbinary.game.layer.resources.GameGraphicsResourceUtil
// import org.allbinary.AndroidUtil
// import org.allbinary.game.configuration.feature.GraphicsFeatureFactory
// import org.allbinary.logic.NullUtil

@global export class GeologicalGameResources extends BasicGameResources {

    jclassName(): string {
        return "org.allbinary.game.layer.geological.resources.GeologicalGameResources";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GeologicalGameResources.jclinitDone) return;
        GeologicalGameResources.jclinitDone = true;
        GeologicalGameResources.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: Object | null = null;
    static get instance(): Object | null {
        GeologicalGameResources.jclinit();
        return GeologicalGameResources.jv_instance;
    }
    static set instance(value: Object | null) {
        GeologicalGameResources.jclinit();
        GeologicalGameResources.jv_instance = value;
    }
    static jclinit_instance(): void {
        GeologicalGameResources.jv_instance = NullUtil.getInstance()!.NULL_OBJECT;
    }
    

    static getInstance(): BasicGameResources | null {
        if (GeologicalGameResources.instance == changetype<Object | null>(NullUtil.getInstance()!.NULL_OBJECT)) {
            GeologicalGameResources.instance = new GeologicalGameResources().jinit_GeologicalGameResources_0(); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return changetype<GeologicalGameResources | null>(GeologicalGameResources.instance);
    }
    

    jinit_GeologicalGameResources_0(): GeologicalGameResources {
        super.jinit_BasicGameResources_0();
        let ROOT: string | null = "/resource";
        let SMALL: string | null = "_20_by_20.png";
        let MEDIUM: string | null = SMALL;
        let SIZE_FOUR: string | null = SMALL;
        let SIZE_FIVE: string | null = SMALL;
        let SIZE_SIX: string | null = SMALL;
        let SIZE: StaticArray<string | null> | null = StaticArray.fromArray<string | null>([SMALL, MEDIUM, SIZE_FOUR, SIZE_FIVE, SIZE_SIX]);
        super.init(ROOT, SIZE); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    append(ROOT: string | null, sizeString: string | null): void {
        super.append(ROOT, sizeString); if (JThrowable.pending !== null) return;
    }
    

    getString(): string | null {
        if (AndroidUtil.isAndroid()) {
            return GameGraphicsResourceUtil.getInstance()!.getStringForFeature(GraphicsFeatureFactory.getInstance()!.SPRITE_QUARTER_ROTATION_GRAPHICS);
        } else {
            return super.getString();
        } if (JThrowable.pending !== null) return null;
        return null;
    }
}

