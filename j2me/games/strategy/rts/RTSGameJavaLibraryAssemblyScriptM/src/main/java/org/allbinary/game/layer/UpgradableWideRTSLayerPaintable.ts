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
// import org.allbinary.string.CommonSeps
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.string.StringUtil

@global export class UpgradableWideRTSLayerPaintable extends RTSLayerCompositePaintable {

    jclassName(): string {
        return "org.allbinary.game.layer.UpgradableWideRTSLayerPaintable";
    }
    cost: string | null = null;

    jfields_UpgradableWideRTSLayerPaintable(): void {
    this.cost = jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING;
    }
    

    jinit_UpgradableWideRTSLayerPaintable_1(upgradableRTSLayerHudPaintable: UpgradableRTSLayerHudPaintable | null): UpgradableWideRTSLayerPaintable {
        if (JThrowable.pending !== null) return this;
        super.jinit_RTSLayerCompositePaintable_1(upgradableRTSLayerHudPaintable);
        this.jfields_UpgradableWideRTSLayerPaintable();
        return this;
    }
    

    update(rtsLayer: RTSLayer | null): void {
        if (JThrowable.pending !== null) return;
        super.update(rtsLayer); if (JThrowable.pending !== null) return;
        this.setCost(JObject.jtoString(jnp(jnp(new StringMaker().jinit_StringMaker_0()!.append(this.getUpgradeCost())).append(jnp<CommonSeps | null>(CommonSeps.getInstance()).SPACE)).append(this.getDownGradeCost()))); if (JThrowable.pending !== null) return;
    }
    

    paint(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        graphics!.drawString(this.getCost(), this.upgradableRTSLayerHudPaintable!.textX, this.upgradableRTSLayerHudPaintable!.costY, 0); if (JThrowable.pending !== null) return;
    }
    

    setCost(cost: string | null): void {
        if (JThrowable.pending !== null) return;
        this.cost = cost;
    }
    

    getCost(): string | null {
        return this.cost;
    }
}

