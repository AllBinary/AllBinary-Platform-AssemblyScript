// Generated Code Do Not Modify
// package org.allbinary.game.configuration.feature

@global export class MultiPlayerGameFeatureFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.game.configuration.feature.MultiPlayerGameFeatureFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (MultiPlayerGameFeatureFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); MultiPlayerGameFeatureFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        MultiPlayerGameFeatureFactory.jclinitDone = true;
        MultiPlayerGameFeatureFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: MultiPlayerGameFeatureFactory | null = null;
    static get instance(): MultiPlayerGameFeatureFactory | null {
        MultiPlayerGameFeatureFactory.jclinit();
        return MultiPlayerGameFeatureFactory.jv_instance;
    }
    static set instance(value: MultiPlayerGameFeatureFactory | null) {
        MultiPlayerGameFeatureFactory.jclinit();
        MultiPlayerGameFeatureFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        MultiPlayerGameFeatureFactory.jv_instance = new MultiPlayerGameFeatureFactory().jinit_MultiPlayerGameFeatureFactory_0();
    }
    

    static getInstance(): MultiPlayerGameFeatureFactory | null {
        return MultiPlayerGameFeatureFactory.instance;
    }
    

    jinit_MultiPlayerGameFeatureFactory_0(): MultiPlayerGameFeatureFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    addCommands(anyType: Object | null): void {
    }
}

