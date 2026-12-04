/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2003 AllBinary 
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
// package org.allbinary.game.layer
// import javax.microedition.lcdui.Graphics
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.graphics.paint.Paintable
// import org.allbinary.logic.string.StringMaker

@global export class RTSLayerCompositePaintable extends Paintable {

    jclassName(): string {
        return "org.allbinary.game.layer.RTSLayerCompositePaintable";
    }
    upgradeCost: string | null = null;
    downGradeCost: string | null = null;
    UPGRADE: string | null = null;
    DOWNGRADE: string | null = null;
    upgradableRTSLayerHudPaintable: UpgradableRTSLayerHudPaintable | null = null;

    jfields_RTSLayerCompositePaintable(): void {
    this.upgradeCost = StringUtil.getInstance()!.EMPTY_STRING;
    this.downGradeCost = StringUtil.getInstance()!.EMPTY_STRING;
    this.UPGRADE = "Up: $";
    this.DOWNGRADE = "Down: $-";
    
    }
    

    jinit_RTSLayerCompositePaintable_1(upgradableRTSLayerHudPaintable: UpgradableRTSLayerHudPaintable | null): RTSLayerCompositePaintable {
        super.jinit_Paintable_0();
        this.jfields_RTSLayerCompositePaintable();
        this.upgradableRTSLayerHudPaintable = upgradableRTSLayerHudPaintable;
        return this;
    }
    

    update(rtsLayer: RTSLayer | null): void {
        if (rtsLayer!.isUpgradeable()) {
            this.setUpgradeCost(JObject.jtoString(new StringMaker().jinit_StringMaker_0()!.append(this.UPGRADE)!.appendint((<i32>(rtsLayer!.getUpgradeCost()))))); if (JThrowable.pending !== null) return;
        } else {
            this.setUpgradeCost(StringUtil.getInstance()!.EMPTY_STRING); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        if (rtsLayer!.isDowngradeable()) {
            this.setDownGradeCost(JObject.jtoString(new StringMaker().jinit_StringMaker_0()!.append(this.DOWNGRADE)!.appendint(rtsLayer!.getDowngradeCost()))); if (JThrowable.pending !== null) return;
        } else {
            this.setDownGradeCost(StringUtil.getInstance()!.EMPTY_STRING); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    paint(graphics: Graphics | null): void {
        graphics!.drawString(this.getDownGradeCost(), this.upgradableRTSLayerHudPaintable!.textX, this.upgradableRTSLayerHudPaintable!.costY1, 0); if (JThrowable.pending !== null) return;
        graphics!.drawString(this.getUpgradeCost(), this.upgradableRTSLayerHudPaintable!.textX, this.upgradableRTSLayerHudPaintable!.costY, 0); if (JThrowable.pending !== null) return;
    }
    

    setUpgradeCost(upgradeCost: string | null): void {
        this.upgradeCost = upgradeCost;
    }
    

    getUpgradeCost(): string | null {
        return this.upgradeCost;
    }
    

    setDownGradeCost(downGradeCost: string | null): void {
        this.downGradeCost = downGradeCost;
    }
    

    getDownGradeCost(): string | null {
        return this.downGradeCost;
    }
}

