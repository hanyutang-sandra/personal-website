import * as T from '../templates';
import * as C from '../contents/ddg';
import { useEffect } from 'react';

function DDG() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []); 

    return (
        <>
            <T.PageHeader bgColor="bg-ddg-orange" src='/ddg_logo_text.png' title="DuckDuckGo projects" alt="DuckDuckGo" />

            <T.IntroSection src='/ddg_logo.png' alt="DuckDuckGo Logo" text={C.introSection} />

            <T.HighlightsBlock>
                <T.HighlightsTitle title='Leadership & Impact'/>

                <T.SingleSectionBlockDark>
                    <T.SectionTitle title='Leading Apple Subscriptions'/>
                    <T.SingleProjectBlock>
                        <T.ProjectImage
                            src='/ddg-subscription-onboarding.png'
                            width={1179}
                            height={2556}
                            alt="DuckDuckGo subscription onboarding and protection activation screen"
                            className="w-full max-w-sm lg:w-1/3 h-auto rounded-xl shadow-sm"
                        />
                        <T.Paragraph text={C.leadingAppleSubscriptions}/>
                    </T.SingleProjectBlock>
                </T.SingleSectionBlockDark>

                <T.SingleSectionBlockLight>
                    <T.SectionTitle title='Privacy-preserving product intelligence'/>
                    <T.SingleProjectBlockReversed>
                        <T.ProjectImage
                            src='/grafana-sample.png'
                            width={3360}
                            height={2100}
                            alt="Sample privacy-preserving product intelligence dashboard"
                        />
                        <T.Paragraph text={C.productIntelligence}/>
                    </T.SingleProjectBlockReversed>
                </T.SingleSectionBlockLight>

                <T.SingleSectionBlockDark>
                    <T.SectionTitle title='AI-enabled engineering systems'/>
                    <T.SingleProjectBlock>
                        <T.ProjectImage
                            src='/duck-ai-product.png'
                            width={2553}
                            height={1758}
                            alt="Duck.ai advanced AI models product page"
                        />
                        <T.Paragraph text={C.aiEnabledSystems}/>
                    </T.SingleProjectBlock>
                </T.SingleSectionBlockDark>

            </T.HighlightsBlock>
        </>
    )
}

export default DDG
