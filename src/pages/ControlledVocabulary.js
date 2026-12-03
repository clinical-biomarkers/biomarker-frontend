import React, { useEffect, useReducer, useState } from "react";
import Helmet from "react-helmet";
import { getTitle, getMeta } from "../utils/head";
import PageLoader from "../components/load/PageLoader";
import DialogAlert from "../components/alert/DialogAlert";
import { Tab, Tabs, Container } from "react-bootstrap";
import "../css/Search.css";
import biomarkerControlledVocabularyData from "../data/json/biomarkerControlledVocabulary";
import { logActivity } from "../data/logging";
import { loadTextFile } from "../data/api";
import Button from "react-bootstrap/Button";
import GetAppIcon from "@mui/icons-material/GetApp";
import { downloadFile } from "../utils/download.js"
import FeedbackWidget from "../components/FeedbackWidget"

/**
 * Biomarker controlled vocabulary component.
 */
const ControlledVocabulary = props => {
  const [conActTabKey, setConActTabKey] = useState('Aspect-Type');
  const [pageLoading, setPageLoading] = useState(true);
  const [aspectType, setAspectType] = useState("");
  const [changeType, setChangeType] = useState("");
  const [entityType, setEntityType] = useState("");

  const [alertDialogInput, setAlertDialogInput] = useReducer(
    (state, newState) => ({ ...state, ...newState }),
    { show: false, id: "" }
  );

  /**
   * useEffect for retriving data and showing page loading effects.
   */
  useEffect(() => {
    setPageLoading(true);
    window.scrollTo(0, 0);
    logActivity();

    loadTextFile(biomarkerControlledVocabularyData.aspect_type.url).then((response) => {
      if (response) {
        setAspectType(response);
        setPageLoading(false);
      } else {
        let message = "aspect_type file download failed.";
        logActivity("user", "", message);
        setPageLoading(false);
      }
    }).catch(function (error) {
      let message = "aspect_type file download failed.";
      logActivity("user", "", message);
      setPageLoading(false);
    });

    setPageLoading(true);
    loadTextFile(biomarkerControlledVocabularyData.change_type.url).then((response) => {
      if (response) {
        setChangeType(response);
        setPageLoading(false);
      } else {
        let message = "change_type file download failed.";
        logActivity("user", "", message);
        setPageLoading(false);
      }
    }).catch(function (error) {
      let message = "change_type file download failed.";
      logActivity("user", "", message);
      setPageLoading(false);
    });

    setPageLoading(true);
    loadTextFile(biomarkerControlledVocabularyData.entity_type.url).then((response) => {
      if (response) {
        setEntityType(response);
        setPageLoading(false);
      } else {
        let message = "entity_type file download failed.";
        logActivity("user", "", message);
        setPageLoading(false);
      }
    }).catch(function (error) {
      let message = "entity_type file download failed.";
      logActivity("user", "", message);
      setPageLoading(false);
    });
  }, []);

  return (
    <>
      <Helmet>
        {getTitle("controlledVocabulary")}
        {getMeta("controlledVocabulary")}
      </Helmet>
      <FeedbackWidget />
      <div className="lander">
        <Container>
          <PageLoader pageLoading={pageLoading} />
          <DialogAlert
            alertInput={alertDialogInput}
            setOpen={input => {
              setAlertDialogInput({ show: input });
            }}
          />
          <div className="content-box-md">
            <h1 className="page-heading">{biomarkerControlledVocabularyData.pageTitle}</h1>
          </div>
          <Tabs
            defaultActiveKey='Aspect-Type'
            transition={false}
            activeKey={conActTabKey}
            mountOnEnter={true}
            unmountOnExit={true}
            onSelect={key => setConActTabKey(key)}
          >
            <Tab
              eventKey='Aspect-Type'
              title={"Aspect Type"}
              className='tab-content-padding'>
              <div id="contents" class="gf-content-div">
                <div style={{ padding: 20, content: 'center' }}>
                  {aspectType !== "" ? <div>
                    <div style={{ paddingLeft: 20, paddingRight: 80, float: 'right' }}>
                      <Button
                        className={"lnk-btn-biom"}
                        variant="link"
                        onClick={() => {
                          downloadFile(aspectType, "aspect_type.txt", "text");
                        }}
                        align="bottom"
                      >
                        <div>
                          <GetAppIcon /> Download
                        </div>
                      </Button>
                    </div>
                    <div style={{ overflow: 'scroll', paddingRight: 40, content: 'center', maxHeight: '600px' }}>
                      <div><pre>{aspectType}</pre></div>
                    </div>
                  </div>
                    : <div>
                      {"Aspect Type file not available."}
                    </div>}
                </div>
              </div>
            </Tab>
            <Tab
              eventKey='Change-Type'
              title={"Change Type"}
              className='tab-content-padding'>
              <div id="contents" class="gf-content-div">
                <div style={{ padding: 20, content: 'center' }}>
                  {changeType !== "" ? <div>
                    <div style={{ paddingLeft: 20, paddingRight: 80, float: 'right' }}>
                      <Button
                        className={"lnk-btn-biom"}
                        variant="link"
                        onClick={() => {
                          downloadFile(changeType, "change_type.txt", "text");
                        }}
                        align="bottom"
                      >
                        <div>
                          <GetAppIcon /> Download
                        </div>
                      </Button>
                    </div>
                    <div style={{ overflow: 'scroll', paddingRight: 40, content: 'center', maxHeight: '600px' }}>
                      <div><pre>{changeType}</pre></div>
                    </div>
                  </div>
                    : <div>
                      {"Change Type file not available."}
                    </div>}
                </div>
              </div>
            </Tab>
            <Tab
              eventKey='Entity-Type'
              title={"Entity Type"}
              className='tab-content-padding'>
              <div id="contents" class="gf-content-div">
                <div style={{ padding: 20, content: 'center' }}>
                  {entityType !== "" ? <div>
                    <div style={{ paddingLeft: 20, paddingRight: 80, float: 'right' }}>
                      <Button
                        className={"lnk-btn-biom"}
                        variant="link"
                        onClick={() => {
                          downloadFile(entityType, "entity_type.txt", "text");
                        }}
                        align="bottom"
                      >
                        <div>
                          <GetAppIcon /> Download
                        </div>
                      </Button>
                    </div>
                    <div style={{ overflow: 'scroll', paddingRight: 40, content: 'center', maxHeight: '600px' }}>
                      <div><pre>{entityType}</pre></div>
                    </div>
                  </div>
                    : <div>
                      {"Entity Type file not available."}
                    </div>}
                </div>
              </div>
            </Tab>
          </Tabs>
        </Container>
      </div>
    </>
  );
};

export default ControlledVocabulary;
