import * as T from '../templates';
import * as C from '../contents/yelp';
import { useEffect } from 'react';

function Yelp() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []); 

    return (
        <>
            <T.PageHeader bgColor="bg-yelp-red" src='/yelpLogo.png' title="Yelp projects" alt="Yelp" />

            <T.IntroSection src='/yelpBurst.png' alt="Yelp Logo" text={C.introSection} />

            <T.HighlightsBlock>
                <T.HighlightsTitle title='Project Highlights'/>
                <T.SingleSectionBlockDark>
                    <T.SectionTitle title='Product features' />
                    
                    <T.SingleProjectBlockReversed>
                        <T.SideImgVertical src='/yelp-videos.png' alt="Yelp search video experience" />
                        <T.Paragraph text={C.videos}/>
                    </T.SingleProjectBlockReversed>

                    <T.BetweenProjectSpace/>

                    <T.SingleProjectBlock>
                        <T.SideImgVertical src='/yelp_refinement.png' alt="Yelp search refinement interface" />
                        <T.Paragraph text={C.grid}/>
                    </T.SingleProjectBlock>

                    <T.SectionFootnote text={C.productProjectsFootnote}/>
                </T.SingleSectionBlockDark>

                <T.SingleSectionBlockLight>
                    <T.SectionTitle title='Platform Improvements'/>
                    
                    <T.SingleProjectBlockReversed>
                        <T.SideVideo src='/yelp_vo.mp4' label="Yelp VoiceOver accessibility demonstration" />
                        <T.Paragraph text={C.a11y}/>
                    </T.SingleProjectBlockReversed>

                    <T.BetweenProjectSpace/>

                    <T.SingleProjectBlock>
                        <T.SideImgHorizontal src='/memoryGraphMock.png' alt="Sample application memory graph" />
                        <T.Paragraph text={C.memoryLeak} />
                    </T.SingleProjectBlock>
                </T.SingleSectionBlockLight>

                <T.SingleSectionBlockDark>
                    <T.SectionTitle title='Obervability'/>

                    <T.SingleProjectBlockReversed>
                        <T.SideImgHorizontal src='/splunkMock.png' alt="Sample observability dashboard" />
                        <T.Paragraph text={C.splunk}/>
                    </T.SingleProjectBlockReversed>

                </T.SingleSectionBlockDark>
            
            </T.HighlightsBlock>
        </>
    )
}

export default Yelp
