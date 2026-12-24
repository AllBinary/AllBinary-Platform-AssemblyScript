/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2006 AllBinary 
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
// package org.allbinary.game.layer.unit
// import org.allbinary.game.layer.resources.BasicGameResources
// import org.allbinary.game.layer.resources.GameGraphicsResourceUtil
// import org.allbinary.AndroidUtil
// import org.allbinary.game.configuration.feature.GraphicsFeatureFactory
// import org.allbinary.logic.NullUtil

@global export class Unit2DecalGameResources extends BasicGameResources {

    jclassName(): string {
        return "org.allbinary.game.layer.unit.Unit2DecalGameResources";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (Unit2DecalGameResources.jclinitDone) return;
        const jsaved = JThrowable.take(); Unit2DecalGameResources.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        Unit2DecalGameResources.jclinitDone = true;
        Unit2DecalGameResources.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: Object | null = null;
    static get instance(): Object | null {
        Unit2DecalGameResources.jclinit();
        return Unit2DecalGameResources.jv_instance;
    }
    static set instance(value: Object | null) {
        Unit2DecalGameResources.jclinit();
        Unit2DecalGameResources.jv_instance = value;
    }
    static jclinit_instance(): void {
        Unit2DecalGameResources.jv_instance = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
    }
    

    static getInstance(): BasicGameResources | null {
        if (JThrowable.pending !== null) return null;
        if (Unit2DecalGameResources.instance == changetype<Object | null>(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT)) { if (JThrowable.pending !== null) return null;
            { const jt = new Unit2DecalGameResources().jinit_Unit2DecalGameResources_0(); if (JThrowable.pending !== null) return null; Unit2DecalGameResources.instance = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return changetype<Unit2DecalGameResources | null>(Unit2DecalGameResources.instance);
    }
    

    jinit_Unit2DecalGameResources_0(): Unit2DecalGameResources {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicGameResources_0();
        let ROOT: string | null = "/unit_decal";
        let SMALL: string | null = "_30_by_30.png";
        let MEDIUM: string | null = SMALL;
        let SIZE_FOUR: string | null = SMALL;
        let SIZE_FIVE: string | null = SMALL;
        let SIZE_SIX: string | null = SMALL;
        let SIZE: StaticArray<string | null> | null = StaticArray.fromArray<string | null>([SMALL, MEDIUM, SIZE_FOUR, SIZE_FIVE, SIZE_SIX]);
        super.init(ROOT, SIZE); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    append(ROOT: string | null, sizeString: string | null): void {
        if (JThrowable.pending !== null) return;
        super.append(ROOT, sizeString); if (JThrowable.pending !== null) return;
    }
    

    getString(): string | null {
        if (JThrowable.pending !== null) return null;
        if (AndroidUtil.isAndroid()) { if (JThrowable.pending !== null) return null;
            return jnp<GameGraphicsResourceUtil | null>(GameGraphicsResourceUtil.getInstance()).getStringForFeature(jnp<GraphicsFeatureFactory | null>(GraphicsFeatureFactory.getInstance()).SPRITE_QUARTER_ROTATION_GRAPHICS);
        } else { if (JThrowable.pending !== null) return null;
            return super.getString();
        } if (JThrowable.pending !== null) return null;
        return null;
    }
}

