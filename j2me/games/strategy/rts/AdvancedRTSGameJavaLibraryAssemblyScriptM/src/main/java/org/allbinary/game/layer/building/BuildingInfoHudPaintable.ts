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
// package org.allbinary.game.layer.building
// import javax.microedition.lcdui.Font
// import javax.microedition.lcdui.Graphics
// import org.allbinary.game.ag.layer.hud.basic.NumberStringHud
// import org.allbinary.game.ag.layer.hud.basic.NumberStringHudFactory
// import org.allbinary.game.layer.SelectionHudPaintable
// import org.allbinary.string.CommonStrings
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.game.graphics.hud.BasicHudFactory
// import org.allbinary.game.layer.NullPathFindingLayer
// import org.allbinary.game.layer.PathFindingLayerInterface
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.graphics.font.MyFontProcessor
// import org.allbinary.logic.math.MathUtil

@global export class BuildingInfoHudPaintable extends SelectionHudPaintable {

    jclassName(): string {
        return "org.allbinary.game.layer.building.BuildingInfoHudPaintable";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (BuildingInfoHudPaintable.jclinitDone) return;
        const jsaved = JThrowable.take(); BuildingInfoHudPaintable.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        BuildingInfoHudPaintable.jclinitDone = true;
        BuildingInfoHudPaintable.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: BuildingInfoHudPaintable | null = null;
    static get instance(): BuildingInfoHudPaintable | null {
        BuildingInfoHudPaintable.jclinit();
        return BuildingInfoHudPaintable.jv_instance;
    }
    static set instance(value: BuildingInfoHudPaintable | null) {
        BuildingInfoHudPaintable.jclinit();
        BuildingInfoHudPaintable.jv_instance = value;
    }
    static jclinit_instance(): void {
        BuildingInfoHudPaintable.jv_instance = new BuildingInfoHudPaintable().jinit_BuildingInfoHudPaintable_0();
    }
    logUtil: LogUtil | null = null;
    HEALTH: string | null = null;
    productivityHud: NumberStringHud | null = null;
    efficiencyHud: NumberStringHud | null = null;
    healthHud: NumberStringHud | null = null;
    maxHealthHud: NumberStringHud | null = null;
    rtsLayer: PathFindingLayerInterface | null = null;
    currentHealth: i32 = 0;

    jfields_BuildingInfoHudPaintable(): void {
    this.logUtil = LogUtil.getInstance();
    this.HEALTH = "Health:";
    
    
    
    
    this.rtsLayer = NullPathFindingLayer.NULL_PATH_FINDING_LAYER;
    this.currentHealth = 0;
    }
    

    static getInstance(): BuildingInfoHudPaintable | null {
        return BuildingInfoHudPaintable.instance;
    }
    

    jinit_BuildingInfoHudPaintable_0(): BuildingInfoHudPaintable {
        if (JThrowable.pending !== null) return this;
        super.jinit_SelectionHudPaintable_0();
        this.jfields_BuildingInfoHudPaintable();
        let numberStringHudFactory: NumberStringHudFactory | null = NumberStringHudFactory.getInstance(); if (JThrowable.pending !== null) return this;
        let productivityHud: NumberStringHud | null = numberStringHudFactory!.NULL_NUMBER_STRING_HUD;
        let efficiencyHud: NumberStringHud | null = numberStringHudFactory!.NULL_NUMBER_STRING_HUD;
        let healthHud: NumberStringHud | null = numberStringHudFactory!.NULL_NUMBER_STRING_HUD;
        let maxHealthHud: NumberStringHud | null = numberStringHudFactory!.NULL_NUMBER_STRING_HUD;
        do {
            let basicHudFactory: BasicHudFactory | null = BasicHudFactory.getInstance(); if (JThrowable.pending !== null) break;
            let basicColor: BasicColor | null = this.getBasicColorP(); if (JThrowable.pending !== null) break;
            let textX: i32 = this.textX;
            let y: i32 = this.y;
            { const jt = new BuildingNumberHud().jinit_BuildingNumberHud_9("Productivity:", 999, basicHudFactory, basicColor, textX, y, 1, 0, true); if (JThrowable.pending !== null) break; productivityHud = jt; }; if (JThrowable.pending !== null) break;
            { const jt = new BuildingNumberHud().jinit_BuildingNumberHud_9("Efficiency:", 999, basicHudFactory, basicColor, textX, y, 2, 0, false); if (JThrowable.pending !== null) break; efficiencyHud = jt; }; if (JThrowable.pending !== null) break;
            { const jt = new BuildingNumberHud().jinit_BuildingNumberHud_9(this.HEALTH, 99999, basicHudFactory, basicColor, textX, y, 3, 0, true); if (JThrowable.pending !== null) break; healthHud = jt; }; if (JThrowable.pending !== null) break;
            { const jt = new BuildingNumberHud().jinit_BuildingNumberHud_9("/ ", 99999, basicHudFactory, basicColor, textX, y, 3, JString.length0(jsnn(this.HEALTH)) + 1, false); if (JThrowable.pending !== null) break; maxHealthHud = jt; }; if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return this;
            this.logUtil!.put(commonStrings!.EXCEPTION, this, commonStrings!.CONSTRUCTOR, e); if (JThrowable.pending !== null) return this;
        } if (JThrowable.pending !== null) return this;
        this.productivityHud = productivityHud;
        this.efficiencyHud = efficiencyHud;
        this.healthHud = healthHud;
        this.maxHealthHud = maxHealthHud;
        return this;
    }
    

    updateMeasurement(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        let font: Font | null = graphics!.getFont(); if (JThrowable.pending !== null) return;
        let totalLength: i32 = JString.length0(this.HEALTH) + jnp<MathUtil | null>(MathUtil.getInstance()).getTotalDigits(this.currentHealth); if (JThrowable.pending !== null) return;
        this.maxHealthHud!.setX(this.textX + MyFontProcessor.defaultStringWidth(font, totalLength)); if (JThrowable.pending !== null) return;
        { const jt = MyFontProcessor.getInstance(); if (JThrowable.pending !== null) return; this.myFontProcessor = jt; }; if (JThrowable.pending !== null) return;
    }
    

    setBasicColorP(basicColor: BasicColor | null): void {
        if (JThrowable.pending !== null) return;
        super.setBasicColorP(basicColor); if (JThrowable.pending !== null) return;
        this.productivityHud!.setBasicColorP(basicColor); if (JThrowable.pending !== null) return;
        this.efficiencyHud!.setBasicColorP(basicColor); if (JThrowable.pending !== null) return;
        this.healthHud!.setBasicColorP(basicColor); if (JThrowable.pending !== null) return;
        this.maxHealthHud!.setBasicColorP(basicColor); if (JThrowable.pending !== null) return;
    }
    

    paint(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        super.paint(graphics); if (JThrowable.pending !== null) return;
        this.myFontProcessor!.process(graphics); if (JThrowable.pending !== null) return;
        this.productivityHud!.paint(graphics); if (JThrowable.pending !== null) return;
        this.efficiencyHud!.paint(graphics); if (JThrowable.pending !== null) return;
        this.healthHud!.paint(graphics); if (JThrowable.pending !== null) return;
        this.maxHealthHud!.paint(graphics); if (JThrowable.pending !== null) return;
        jnp(this.getAnimationInterface()).paintXY(graphics, this.imageX, this.y); if (JThrowable.pending !== null) return;
    }
    

    updateSelectionInfo(): void {
        if (JThrowable.pending !== null) return;
        let buildingLayer: BuildingLayer | null = changetype<BuildingLayer | null>(this.rtsLayer);
        this.setName(buildingLayer!.getName()); if (JThrowable.pending !== null) return;
        this.setAnimationInterface(buildingLayer!.getVerticleBuildAnimationInterface()); if (JThrowable.pending !== null) return;
        this.productivityHud!.set(buildingLayer!.getProductivity()); if (JThrowable.pending !== null) return;
        this.efficiencyHud!.set(buildingLayer!.getEfficiency() / 100); if (JThrowable.pending !== null) return;
        { const jt = jnp(buildingLayer!.getHealthInterface()).getHealth(); if (JThrowable.pending !== null) return; this.currentHealth = jt; }; if (JThrowable.pending !== null) return;
        this.healthHud!.set(this.currentHealth); if (JThrowable.pending !== null) return;
        this.myFontProcessor = this.updateMyFontProcessor;
        this.maxHealthHud!.set(jnp(buildingLayer!.getHealthInterface()).getMaxHealth()); if (JThrowable.pending !== null) return;
    }
    

    setRtsLayer(rtsLayer: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.rtsLayer = rtsLayer;
    }
}

@global export class BuildingNumberHud extends NumberStringHud {

    jclassName(): string {
        return "org.allbinary.game.layer.building.BuildingNumberHud";
    }
    baseTextX: i32 = 0;
    baseY: i32 = 0;
    row: i32 = 0;
    prefixLength: i32 = 0;
    positionBeforeMeasurement: bool = false;

    jfields_BuildingNumberHud(): void {
        
        
        
        
        
    }
        

        jinit_BuildingNumberHud_9(label: string | null, maximum: i32, basicHudFactory: BasicHudFactory | null, basicColor: BasicColor | null, baseTextX: i32, baseY: i32, row: i32, prefixLength: i32, positionBeforeMeasurement: bool): BuildingNumberHud {
            if (JThrowable.pending !== null) return this;
            super.jinit_NumberStringHud_6(label, maximum, basicHudFactory!.ABSOLUTE, basicHudFactory!.HORIZONTAL, 0, basicColor);
            this.jfields_BuildingNumberHud();
            this.baseTextX = baseTextX;
            this.baseY = baseY;
            this.row = row;
            this.prefixLength = prefixLength;
            this.positionBeforeMeasurement = positionBeforeMeasurement;
            return this;
        }
        

        updateMeasurement(graphics: Graphics | null): void {
            if (JThrowable.pending !== null) return;
            if (!this.positionBeforeMeasurement) {
                super.updateMeasurement(graphics); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            let font: Font | null = graphics!.getFont(); if (JThrowable.pending !== null) return;
            { const jt = this.baseTextX + this.prefixLength * font!.getHeight(); if (JThrowable.pending !== null) return; this.updateMaxWidth = jt; }; if (JThrowable.pending !== null) return;
            { const jt = this.baseY + this.row * font!.getHeight(); if (JThrowable.pending !== null) return; this.updateMaxHeight = jt; }; if (JThrowable.pending !== null) return;
            if (this.positionBeforeMeasurement) {
                super.updateMeasurement(graphics); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        }
}

