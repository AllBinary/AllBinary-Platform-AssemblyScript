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
// package org.allbinary.game.graphics.hud
// import org.allbinary.graphics.GPoint
// import org.allbinary.graphics.PointFactory

@global export class HudGraphicsPosition extends JObject {

    jclassName(): string {
        return "org.allbinary.game.graphics.hud.HudGraphicsPosition";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (HudGraphicsPosition.jclinitDone) return;
        const jsaved = JThrowable.take(); HudGraphicsPosition.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        HudGraphicsPosition.jclinitDone = true;
        HudGraphicsPosition.jclinit_NULL_HUD_GRAPHICS_POSITION(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_HUD_GRAPHICS_POSITION: HudGraphicsPosition | null = null;
    static get NULL_HUD_GRAPHICS_POSITION(): HudGraphicsPosition | null {
        HudGraphicsPosition.jclinit();
        return HudGraphicsPosition.jv_NULL_HUD_GRAPHICS_POSITION;
    }
    static set NULL_HUD_GRAPHICS_POSITION(value: HudGraphicsPosition | null) {
        HudGraphicsPosition.jclinit();
        HudGraphicsPosition.jv_NULL_HUD_GRAPHICS_POSITION = value;
    }
    static jclinit_NULL_HUD_GRAPHICS_POSITION(): void {
        HudGraphicsPosition.jv_NULL_HUD_GRAPHICS_POSITION = new HudGraphicsPosition().jinit_HudGraphicsPosition_2(jnp<PointFactory | null>(PointFactory.getInstance()).ZERO_ZERO, 9);
    }
    anchor: i32 = 0;
    point: GPoint | null = null;

    jfields_HudGraphicsPosition(): void {
    this.anchor = 0;
    this.point = jnp<PointFactory | null>(PointFactory.getInstance()).ZERO_ZERO;
    }
    

    jinit_HudGraphicsPosition_2(point: GPoint | null, anchor: i32): HudGraphicsPosition {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_HudGraphicsPosition();
        this.setAnchor(anchor); if (JThrowable.pending !== null) return this;
        this.setPoint(point); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    getAnchor(): i32 {
        return this.anchor;
    }
    

    setAnchor(anchor: i32): void {
        if (JThrowable.pending !== null) return;
        this.anchor = anchor;
    }
    

    getPoint(): GPoint | null {
        return this.point;
    }
    

    setPoint(point: GPoint | null): void {
        if (JThrowable.pending !== null) return;
        this.point = point;
    }
}

