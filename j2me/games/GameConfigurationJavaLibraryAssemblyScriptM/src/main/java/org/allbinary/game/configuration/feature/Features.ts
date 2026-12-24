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
// package org.allbinary.game.configuration.feature
// import org.allbinary.game.configuration.event.GameFeatureEvent
// import org.allbinary.game.configuration.event.GameFeatureEventHandler
// import org.allbinary.logic.NullUtil
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.communication.log.PreLogUtil
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.system.os.GenericOperatingSystem
// import org.allbinary.logic.system.os.OperatingSystemFactory
// import org.allbinary.string.CommonLabels
// import org.allbinary.string.CommonStrings
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD

@global export class Features extends JObject {

    jclassName(): string {
        return "org.allbinary.game.configuration.feature.Features";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (Features.jclinitDone) return;
        const jsaved = JThrowable.take(); Features.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        Features.jclinitDone = true;
        Features.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: Object | null = null;
    static get SINGLETON(): Object | null {
        Features.jclinit();
        return Features.jv_SINGLETON;
    }
    static set SINGLETON(value: Object | null) {
        Features.jclinit();
        Features.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        Features.jv_SINGLETON = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
    }
    logUtil: LogUtil | null = null;
    commonStrings: CommonStrings | null = null;
    list: BasicArrayList | null = null;
    defaultList: BasicArrayList | null = null;

    jfields_Features(): void {
    this.logUtil = LogUtil.getInstance();
    this.commonStrings = CommonStrings.getInstance();
    
    
    }
    

    static getInstance(): Features | null {
        if (JThrowable.pending !== null) return null;
        if (Features.SINGLETON == changetype<Object | null>(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT)) { if (JThrowable.pending !== null) return null;
            { const jt = new Features().jinit_Features_0(); if (JThrowable.pending !== null) return null; Features.SINGLETON = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return changetype<Features | null>(Features.SINGLETON);
    }
    

    jinit_Features_0(): Features {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_Features();
        { const jt = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return this; this.list = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return this; this.defaultList = jt; }; if (JThrowable.pending !== null) return this;
        this.init(); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    addDefault(gameFeature: Feature | null): void {
        if (JThrowable.pending !== null) return;
        this.add(gameFeature); if (JThrowable.pending !== null) return;
        if (!this.defaultList!.contains(gameFeature)) { if (JThrowable.pending !== null) return;
            this.defaultList!.add(gameFeature); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    add(gameFeature: Feature | null): void {
        if (JThrowable.pending !== null) return;
        if (!this.list!.contains(gameFeature)) { if (JThrowable.pending !== null) return;
            this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(jnp<CommonLabels | null>(CommonLabels.getInstance()).START_LABEL)).append(JObject.jtoString(gameFeature))), this, this.commonStrings!.ADD); if (JThrowable.pending !== null) return;
            this.list!.add(gameFeature); if (JThrowable.pending !== null) return;
            jnp<GameFeatureEventHandler | null>(GameFeatureEventHandler.getInstance()).fireEvent(new GameFeatureEvent().jinit_GameFeatureEvent_2(gameFeature, JObject.jtoString(gameFeature))); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    removeDefault(gameFeature: Feature | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(jnp<CommonLabels | null>(CommonLabels.getInstance()).START_LABEL)).append(JObject.jtoString(gameFeature))), this, "removeDefault"); if (JThrowable.pending !== null) return;
        this.remove(gameFeature); if (JThrowable.pending !== null) return;
        this.defaultList!.remove(gameFeature); if (JThrowable.pending !== null) return;
    }
    

    remove(gameFeature: Feature | null): void {
        if (JThrowable.pending !== null) return;
        if (this.list!.contains(gameFeature)) { if (JThrowable.pending !== null) return;
            this.logUtil!.putF(this.commonStrings!.START, this, this.commonStrings!.REMOVE); if (JThrowable.pending !== null) return;
            this.list!.remove(gameFeature); if (JThrowable.pending !== null) return;
            jnp<GameFeatureEventHandler | null>(GameFeatureEventHandler.getInstance()).fireEvent(new GameFeatureEvent().jinit_GameFeatureEvent_2(gameFeature, JObject.jtoString(gameFeature))); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    init(): void {
        if (JThrowable.pending !== null) return;
        do {
            let gameFeatureFactory: GameFeatureFactory | null = GameFeatureFactory.getInstance(); if (JThrowable.pending !== null) break;
            let inputFeatureFactory: InputFeatureFactory | null = InputFeatureFactory.getInstance(); if (JThrowable.pending !== null) break;
            let sensorFeatureFactory: SensorFeatureFactory | null = SensorFeatureFactory.getInstance(); if (JThrowable.pending !== null) break;
            let touchFeatureFactory: TouchFeatureFactory | null = TouchFeatureFactory.getInstance(); if (JThrowable.pending !== null) break;
            this.addDefault(jnn(gameFeatureFactory).ARTIFICIAL_INTELLEGENCE_PROCESSOR); if (JThrowable.pending !== null) break;
            this.addDefault(jnn(gameFeatureFactory).COLLIDABLE_INTERFACE_LAYER_PROCESSOR); if (JThrowable.pending !== null) break;
            this.addDefault(jnn(gameFeatureFactory).GAME_INPUT_LAYER_PROCESSOR); if (JThrowable.pending !== null) break;
            this.addDefault(jnn(gameFeatureFactory).TICKABLE_LAYER_PROCESSOR); if (JThrowable.pending !== null) break;
            this.addDefault(jnn(inputFeatureFactory).MULTI_KEY_PRESS); if (JThrowable.pending !== null) break;
            this.addDefault(jnn(inputFeatureFactory).REMOVE_DUPLICATE_KEY_PRESSES); if (JThrowable.pending !== null) break;
            this.addDefault(jnn(gameFeatureFactory).SCREEN_SHAKE); if (JThrowable.pending !== null) break;
            this.addDefault(jnn(gameFeatureFactory).POST_IMAGE_LOADING_MODIFICATION); if (JThrowable.pending !== null) break;
            let operatingSystemInterface: GenericOperatingSystem | null = jnn(OperatingSystemFactory.getInstance()).getOperatingSystemInstance(); if (JThrowable.pending !== null) break;
            if (jnn(operatingSystemInterface).isOverScan()) { if (JThrowable.pending !== null) break;
                this.addDefault(jnn(sensorFeatureFactory).NO_ORIENTATION); if (JThrowable.pending !== null) break;
                this.addDefault(jnn(touchFeatureFactory).HIDE_SCREEN_BUTTONS); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break;
                this.addDefault(jnn(sensorFeatureFactory).ORIENTATION_SENSORS); if (JThrowable.pending !== null) break;
                this.addDefault(jnn(touchFeatureFactory).AUTO_HIDE_SHOW_SCREEN_BUTTONS); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            this.addDefault(jnn(touchFeatureFactory).TOUCH_ENABLED); if (JThrowable.pending !== null) break;
            this.addDefault(jnn(MainFeatureFactory.getInstance()).FULL_SCREEN); if (JThrowable.pending !== null) break;
            this.addDefault(jnn(MainFeatureFactory.getInstance()).LOAD_ONDEMAND); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            PreLogUtil.putOE(this.commonStrings!.EXCEPTION, this, this.commonStrings!.INIT, e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    isDefault(gameFeature: Feature | null): bool {
        if (JThrowable.pending !== null) return false;
        return this.defaultList!.contains(gameFeature);
    }
    

    isFeature(gameFeature: Feature | null): bool {
        if (JThrowable.pending !== null) return false;
        return this.list!.contains(gameFeature);
    }
    

    toggle(gameFeature: Feature | null): void {
        if (JThrowable.pending !== null) return;
        if (this.isFeature(gameFeature)) { if (JThrowable.pending !== null) return;
            this.remove(gameFeature); if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            this.add(gameFeature); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

